import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSignOutAlt,
  FaSearch,
} from "react-icons/fa";

import API from "../services/api";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    status: "Applied",
  });

  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    company: "",
    position: "",
    status: "Applied",
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addJob = async (e) => {
    e.preventDefault();

    try {
      await API.post("/jobs", formData);

      setFormData({
        company: "",
        position: "",
        status: "Applied",
      });

      fetchJobs();
    } catch (err) {
      alert("Failed to Add Job");
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    try {
      await API.delete(`/jobs/${id}`);
      fetchJobs();
    } catch (err) {
      alert("Failed to Delete Job");
    }
  };

  const startEdit = (job) => {
    setEditingId(job._id);

    setEditData({
      company: job.company,
      position: job.position,
      status: job.status,
    });
  };

  const saveEdit = async () => {
    try {
      await API.put(`/jobs/${editingId}`, editData);

      setEditingId(null);

      fetchJobs();
    } catch (err) {
      alert("Failed to Update Job");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filteredJobs = jobs.filter((job) =>
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">

      <Header />

      <div className="top-bar">
        <button className="logout-btn" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      <div className="stats">

        <div className="card total">
          <h3>Total Jobs</h3>
          <h2>{jobs.length}</h2>
        </div>

        <div className="card applied">
          <h3>Applied</h3>
          <h2>{jobs.filter(job => job.status==="Applied").length}</h2>
        </div>

        <div className="card interview">
          <h3>Interview</h3>
          <h2>{jobs.filter(job => job.status==="Interview").length}</h2>
        </div>

        <div className="card selected">
          <h3>Selected</h3>
          <h2>{jobs.filter(job => job.status==="Selected").length}</h2>
        </div>

      </div>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search company..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>

      <h2>Add New Job</h2>

      <form onSubmit={addJob}>

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="position"
          placeholder="Position"
          value={formData.position}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Selected</option>
        </select>

        <button className="add-btn">
          <FaPlus /> Add Job
        </button>

      </form>

      <h2>All Jobs</h2>
      {filteredJobs.length === 0 ? (
  <p>No Jobs Found</p>
) : (
  filteredJobs.map((job) => (
    <div className="job-card" key={job._id}>
      {editingId === job._id ? (
        <>
          <input
            type="text"
            value={editData.company}
            onChange={(e) =>
              setEditData({
                ...editData,
                company: e.target.value,
              })
            }
          />

          <input
            type="text"
            value={editData.position}
            onChange={(e) =>
              setEditData({
                ...editData,
                position: e.target.value,
              })
            }
          />

          <select
            value={editData.status}
            onChange={(e) =>
              setEditData({
                ...editData,
                status: e.target.value,
              })
            }
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
            <option>Selected</option>
          </select>

          <div className="button-group">
            <button className="edit-btn" onClick={saveEdit}>
              Save
            </button>

            <button
              className="delete-btn"
              onClick={() => setEditingId(null)}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3>{job.company}</h3>

          <p>
            <strong>Position:</strong> {job.position}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`status ${job.status.toLowerCase()}`}
            >
              {job.status}
            </span>
          </p>

          <div className="button-group">
            <button
              className="edit-btn"
              onClick={() => startEdit(job)}
            >
              <FaEdit /> Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteJob(job._id)}
            >
              <FaTrash /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  ))
)}

<Footer />
    </div>
  );
}

export default Dashboard;