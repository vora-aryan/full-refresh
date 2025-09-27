import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { EmpProvider } from "../Context/EmpContextProvider";
import EmpContext from "../Context/EmpContext";

const empData = [
  { id: 1, name: "Aryan Vora", age: 22, designation: "Software Engineer" },
  { id: 2, name: "John Doe", age: 25, designation: "Product Manager" },
  { id: 3, name: "Jane Smith", age: 28, designation: "Designer" },
];
const Employee = () => {
  const { id } = useParams();
  const { empDataState, handleAddEmployee } = useContext(EmpContext);
  const [empName, setEmpName] = React.useState("");
  const navigate = useNavigate();

  const doesEmpExist = empData.filter((emp) => emp.id == id);

  if (!doesEmpExist.length) {
    return <div>Employee with ID {id} does not exist.</div>;
  }
  return (
    <>
      <div>
        <h2>Emp Details</h2>
        {empData
          .filter((emp) => emp.id == id)
          .map((emp) => (
            <div key={emp.id}>
              <p>Name: {emp.name}</p>
              <p>Age: {emp.age}</p>
              <p>Designation: {emp.designation}</p>
            </div>
          ))}
        <input
          placeholder="Add Employee"
          onChange={(e) => setEmpName(e.target.value)}
          value={empName}
        ></input>
        <button
          onClick={() => {
            handleAddEmployee({
              id: empData.length + 1,
              name: empName,
              age: 30,
              designation: "New Hire",
            });
            setEmpName("");
          }}
        >
          Add Employee
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-red-400 text-white p-2 rounded mx-2"
        >
          back to dashboard
        </button>
      </div>
      <br />
      <br />
      <br />
      <h2>Employees of the month List</h2>
      {empDataState?.map((emp) => (
        <div key={emp.id}>
          <p>Name: {emp.name}</p>
          <p>Age: {emp.age}</p>
          <p>Designation: {emp.designation}</p>
          <p>--------------------------</p>
        </div>
      ))}
    </>
  );
};

export default Employee;
