import { useEffect, useState } from "react";
import API from "../services/api";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {

    try {

      const res = await API.get("/employees");

      setEmployees(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div>

      <h2 className="section-title">
        Employee List
      </h2>

      <div className="employee-list">

        {employees.map((emp) => (

          <div
            className="employee-card"
            key={emp._id}
          >

            <h3>{emp.name}</h3>

            <p>
              <strong>Email:</strong> {emp.email}
            </p>

            <p>
              <strong>Department:</strong> {emp.department}
            </p>

            <p>
              <strong>Skills:</strong>{" "}
              {emp.skills.join(", ")}
            </p>

            <p>
              <strong>Performance:</strong>{" "}
              {emp.performanceScore}
            </p>

            <p>
              <strong>Experience:</strong>{" "}
              {emp.experience} years
            </p>

          </div>

        ))}

      </div>
    </div>
  );
}

export default EmployeeList;