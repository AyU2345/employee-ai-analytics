import { useState } from "react";
import API from "../services/api";

function EmployeeForm() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    skills: "",
    performanceScore: "",
    experience: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post("/employees", {
        ...form,
        skills: form.skills.split(","),
      });

      alert("Employee Added Successfully");

      window.location.reload();

    } catch (error) {

      alert("Error Adding Employee");

    }
  };

  return (
    <div className="form-container">

      <h2 className="section-title">
        Add Employee
      </h2>

      <form
        onSubmit={handleSubmit}
        className="form-grid"
      >

        <input
          type="text"
          placeholder="Employee Name"
          required
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        <input
          type="email"
          placeholder="Employee Email"
          required
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Department"
          required
          onChange={(e) =>
            setForm({
              ...form,
              department: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Skills (React,Node,MongoDB)"
          required
          onChange={(e) =>
            setForm({
              ...form,
              skills: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Performance Score"
          required
          onChange={(e) =>
            setForm({
              ...form,
              performanceScore: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Years of Experience"
          required
          onChange={(e) =>
            setForm({
              ...form,
              experience: e.target.value,
            })
          }
        />

        <button type="submit">
          Add Employee
        </button>

      </form>
    </div>
  );
}

export default EmployeeForm;