import React, { useState } from "react";

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    location: "",
    salary: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form data captured! (No backend submission needed)");
    console.log(formData);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Add Employee</h2>
      <form onSubmit={handleSubmit} className="col-md-6 mx-auto border p-4 rounded shadow">
        <div className="mb-3">
          <label className="form-label">Name:</label>
          <input type="text" className="form-control" name="name" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Designation:</label>
          <input type="text" className="form-control" name="designation" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Location:</label>
          <input type="text" className="form-control" name="location" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Salary:</label>
          <input type="number" className="form-control" name="salary" onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success w-100">Submit</button>
      </form>
    </div>
  );
};

export default EmployeeForm;
