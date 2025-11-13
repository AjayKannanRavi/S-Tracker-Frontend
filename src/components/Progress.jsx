import { useState, useEffect } from "react";
import api from "../api";

export default function Progress() {
  const [progressList, setProgressList] = useState([]);
  const [subjectList, setSubjectList] = useState([]);
  const [completedUnits, setCompletedUnits] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [expectedCompletion, setExpectedCompletion] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchProgress();
    fetchSubjects();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await api.get("/progress");
      setProgressList(res.data);
    } catch (err) {
      console.error("Error fetching progress:", err.response?.data || err.message);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/subject");
      setSubjectList(res.data);
    } catch (err) {
      console.error("Error fetching subjects:", err.response?.data || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!completedUnits || !lastUpdated || !expectedCompletion || !subjectId) {
      alert("Please fill all fields!");
      return;
    }

    const payload = {
      completedUnits: parseInt(completedUnits),
      lastUpdated,
      expectedCompletionDate: expectedCompletion,
      subjectId: parseInt(subjectId)
    };

    try {
      const res = await api.post("/progress", payload);
      setProgressList([...progressList, res.data]);
      setCompletedUnits("");
      setLastUpdated("");
      setExpectedCompletion("");
      setSubjectId("");
    } catch (err) {
      console.error("Error adding progress:", err.response?.data || err.message);
      alert("Failed to add progress. Check console for details.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this progress?`)) {
      try {
        await api.delete(`/progress/${id}`);
        console.log("Deleted progress ID:", id);
        fetchProgress(); // Refresh to reflect any cascading changes
      } catch (err) {
        console.error("Error deleting progress:", err.response?.data || err.message);
        alert("Failed to delete progress. Check console for details.");
      }
    }
  };

  const handleSearch = async () => {
    try {
      const res = await api.get("/progress/search", { params: { query: searchTerm } });
      setProgressList(res.data);
    } catch (error) {
      console.error("Error searching progress:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    const debounceSearch = setTimeout(() => {
      if (searchTerm) { // Only search if there’s a term
        handleSearch();
      } else {
        fetchProgress(); // Reset to full list if search term is empty
      }
    }, 300); // Debounce to limit API calls
    return () => clearTimeout(debounceSearch);
  }, [searchTerm]);

  return (
    <div className="container progress-page">
      <h2 className="page-title"> Track Syllabus Progress</h2>

      <div className="progress-form-card">
        <h3>Add Progress</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Completed Units"
            value={completedUnits}
            onChange={e => setCompletedUnits(e.target.value)}
          />
          <input
            type="date"
            placeholder="Last Updated"
            value={lastUpdated}
            onChange={e => setLastUpdated(e.target.value)}
          />
          <input
            type="date"
            placeholder="Expected Completion"
            value={expectedCompletion}
            onChange={e => setExpectedCompletion(e.target.value)}
          />
          <select value={subjectId} onChange={e => setSubjectId(e.target.value)}>
            <option value="">Select Subject</option>
            {subjectList.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button type="submit">Add Progress</button>
        </form>
      </div>

      <h3 className="table-title">Search Progress</h3>
      <input
        type="text"
        placeholder="Search by ID, Units, Date, or Subject Name..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <h3 className="table-title">All Progress</h3>
      <div className="progress-table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Completed Units</th>
              <th>Last Updated</th>
              <th>Expected Completion</th>
              <th>Subject</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {progressList.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.completedUnits}</td>
                <td>{p.lastUpdated}</td>
                <td>{p.expectedCompletionDate}</td>
                <td>{p.subjectName || "-"}</td>
                <td>
                  <button onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}