import { useState, useEffect } from "react";
import api from "../api";

export default function Subject() {
  const [subjectList, setSubjectList] = useState([]);
  const [facultyList, setFacultyList] = useState([]);
  const [name, setName] = useState("");
  const [totalUnits, setTotalUnits] = useState("");
  const [semester, setSemester] = useState("");
  const [facultyId, setFacultyId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchSubjects();
    fetchFaculty();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/subject");
      setSubjectList(res.data);
    } catch (err) {
      console.error("Error fetching subjects:", err.response?.data || err.message);
    }
  };

  const fetchFaculty = async () => {
    try {
      const res = await api.get("/faculty");
      setFacultyList(res.data);
    } catch (err) {
      console.error("Error fetching faculty:", err.response?.data || err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !totalUnits || !semester || !facultyId) {
      alert("Please fill all fields!");
      return;
    }

    try {
      await api.post("/subject", {
        name,
        totalUnits: parseInt(totalUnits),
        semester,
        faculty: { id: parseInt(facultyId) }
      });
      setName(""); setTotalUnits(""); setSemester(""); setFacultyId("");
      fetchSubjects();
    } catch (err) {
      console.error("Error adding subject:", err.response?.data || err.message);
      alert("Failed to add subject. Check console for details.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this subject?`)) {
      try {
        await api.delete(`/subject/${id}`);
        console.log("Deleted subject ID:", id);
        fetchSubjects(); // Refresh to reflect cascading deletion of progress
        fetchFaculty(); // Refresh to ensure faculty list is updated if needed
      } catch (err) {
        console.error("Error deleting subject:", err.response?.data || err.message);
        alert("Failed to delete subject. Check console for details.");
      }
    }
  };

  const handleSearch = async () => {
    try {
      const res = await api.get("/subject/search", { params: { query: searchTerm } });
      setSubjectList(res.data);
    } catch (error) {
      console.error("Error searching subjects:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    const debounceSearch = setTimeout(() => {
      if (searchTerm) { // Only search if there’s a term
        handleSearch();
      } else {
        fetchSubjects(); // Reset to full list if search term is empty
      }
    }, 300); // Debounce to limit API calls
    return () => clearTimeout(debounceSearch);
  }, [searchTerm]);

  return (
    <div className="container subject-page">
      <h2 className="page-title"> Subject Management</h2>

      <div className="subject-form-card">
        <h3>Add New Subject</h3>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Subject Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            placeholder="Total Units"
            type="number"
            value={totalUnits}
            onChange={e => setTotalUnits(e.target.value)}
          />
          <input
            placeholder="Semester"
            value={semester}
            onChange={e => setSemester(e.target.value)}
          />
          <select value={facultyId} onChange={e => setFacultyId(e.target.value)}>
            <option value="">Select Faculty</option>
            {facultyList.map(f => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
          <button type="submit">Add Subject</button>
        </form>
      </div>

      <h3 className="table-title">Search Subjects</h3>
      <input
        type="text"
        placeholder="Search by ID, Name, Units, Semester, Faculty, or Progress Units..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <h3 className="table-title">All Subjects</h3>
      <div className="subject-table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Total Units</th>
              <th>Semester</th>
              <th>Faculty</th>
              <th>Progress Units</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {subjectList.map(s => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.totalUnits}</td>
                <td>{s.semester}</td>
                <td>{s.facultyName || "-"}</td>
                <td>{s.progressUnits?.join(", ") || "-"}</td>
                <td>
                  <button onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}