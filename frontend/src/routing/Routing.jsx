import { Link, Route, Routes } from "react-router-dom";
import { About, AboutCompany, AboutEmployees } from "../pages/About";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import App from "../App";
import Employee from "../pages/Employee";
import { EmpProvider } from "../Context/EmpContextProvider";
import MultiSelectInput from "../components/MultiSelectInput";

const Routing = () => {
  return (
    <>
      <div>
        <Link to="/home">Home</Link> | <Link to="/about">About</Link> |{" "}
        <Link to="/contact">Contact</Link> | <Link to="/">App</Link>
        <Link to="/multiselect"> | MultiSelect</Link>
      </div>
      <EmpProvider>
        <Routes>
          <Route path="/" element={<App />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/about" element={<About />}>
            <Route path="company" element={<AboutCompany />} />
            <Route path="employees" element={<AboutEmployees />} />
          </Route>
          <Route path="/employee/:id" element={<Employee />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/multiselect" element={<MultiSelectInput />}></Route>

          <Route path="*" element={<div>404 Not Found</div>}></Route>
        </Routes>
      </EmpProvider>
    </>
  );
};

export default Routing;
