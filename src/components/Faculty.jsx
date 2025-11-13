import { useState, useEffect } from "react";
import api from "../api";

export default function Faculty() {
  const [facultyList, setFacultyList] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const res = await api.get("/faculty");
      setFacultyList(res.data);
    } catch (error) {
      console.error("Error fetching faculty:", error.response?.data || error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !department) {
      alert("Please fill all fields!");
      return;
    }

    try {
      await api.post("/faculty", { name, email, department });
      setName(""); setEmail(""); setDepartment("");
      fetchFaculty();
    } catch (error) {
      console.error("Error adding faculty:", error.response?.data || error.message);
      alert("Failed to add faculty. Check console for details.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this faculty?`)) {
      try {
        await api.delete(`/faculty/${id}`);
        console.log("Deleted faculty ID:", id);
        fetchFaculty(); // Refresh to reflect cascading deletion of subjects
      } catch (err) {
        console.error("Error deleting faculty:", err.response?.data || err.message);
        alert("Failed to delete faculty. Check console for details.");
      }
    }
  };

  const handleSearch = async () => {
    try {
      const res = await api.get("/faculty/search", { params: { query: searchTerm } });
      setFacultyList(res.data);
    } catch (error) {
      console.error("Error searching faculty:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    const debounceSearch = setTimeout(() => {
      if (searchTerm) { // Only search if there’s a term
        handleSearch();
      } else {
        fetchFaculty(); // Reset to full list if search term is empty
      }
    }, 300); // Debounce to limit API calls
    return () => clearTimeout(debounceSearch);
  }, [searchTerm]);

  return (
    <div className="container faculty-page">
      <h2 className="page-title"> Faculty Management</h2>

      <div className="faculty-form-card">
        <h3>Add New Faculty</h3>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input
            placeholder="Department"
            value={department}
            onChange={e => setDepartment(e.target.value)}
          />
          <button type="submit">Add Faculty</button>
        </form>
      </div>

      <h3 className="table-title">Search Faculty</h3>
      <input
        type="text"
        placeholder="Search by Name, Email, Department, ID, or Subjects..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <h3 className="table-title">All Faculty</h3>
      <div className="faculty-table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Subjects</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {facultyList.map(f => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td>{f.name}</td>
                <td>{f.email}</td>
                <td>{f.department}</td>
                <td>{f.subjects?.join(", ") || "-"}</td>
                <td>
                  <button onClick={() => handleDelete(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}