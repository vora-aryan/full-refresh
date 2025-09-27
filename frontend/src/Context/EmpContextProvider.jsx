import React from "react";
import EmpContext from "./EmpContext";

export const EmpProvider = ({ children }) => {
  const empData = [
    { id: 1, name: "Aryan Vora", age: 22, designation: "Software Engineer" },
    { id: 2, name: "John Doe", age: 25, designation: "Product Manager" },
    { id: 3, name: "Jane Smith", age: 28, designation: "Designer" },
  ];

  const [empDataState, setEmpDataState] = React.useState(empData);

  const handleAddEmployee = (newEmp) => {
    setEmpDataState([...empDataState, newEmp]);
  };
  return (
    <EmpContext.Provider value={{ empDataState, handleAddEmployee }}>
      {children}
    </EmpContext.Provider>
  );
};
