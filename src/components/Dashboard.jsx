import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee Dashboard</h2>
      <table className="table table-bordered table-hover text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
