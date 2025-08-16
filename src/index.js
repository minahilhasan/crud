import React,{useState} from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom';
import Welcome from "./components/Welcome";
import Doctors from "./components/Doctors";
import DoctorList from "./components/DoctorList";


function App(){
  const [doctors, setDoctors] = useState([]);
  return(
    <Router>
      <nav>
        <Link to="/" class="mylink">Welcome</Link> | {" "}
        <Link to="/doctors" class="mylink">Add Doctors</Link> | {" "}
        <Link to="/doctorlist" class="mylink">Doctors on Panel</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Welcome/>}/>
        <Route path="/doctors" element={<Doctors doctors={doctors} setDoctors={setDoctors} />} />
        <Route path="/doctorlist" element={<DoctorList doctors={doctors} setDoctors={setDoctors} />} />
      </Routes>
    </Router>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);