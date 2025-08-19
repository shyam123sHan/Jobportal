import "./App.css";
import React, { useState, useEffect } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/jobs")
      .then(res => res.json())
      .then(data => setJobs(data));
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: "DELETE",
    });
    setJobs(jobs.filter(job => job.id !== id));
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Job Tracker</h1>
      <JobForm setJobs={setJobs} />
      <JobList jobs={jobs} onDelete={handleDelete} />
    </div>
  );
}

export default App;
