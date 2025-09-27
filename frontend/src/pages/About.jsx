import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

export const About = () => {
  return (
    <div>
      About
      <Link to="company">Company</Link> |<Link to="employees">Employees</Link>
      <Outlet />
    </div>
  );
};

export const AboutCompany = () => {
  return <div>About Company</div>;
};

export const AboutEmployees = () => {
  const navigate = useNavigate();
  const [id, setId] = React.useState("");
  return (
    <div>
      About Employees
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />{" "}
      <label>Get by ID</label>
      <button
        onClick={() => {
          navigate(`/employee/${id}`);
        }}
      >
        See details
      </button>
    </div>
  );
};
