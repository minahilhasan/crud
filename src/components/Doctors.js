import React, {useState} from 'react';
import '../index.css';
import { useNavigate } from 'react-router-dom';


function Doctors({doctors,setDoctors}){
    const[name,setName]=useState('');
    const [title,setTitle]=useState('');
    const navigate=useNavigate();
        const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !title.trim()) {
            alert('Please enter both name and title.');
            return;
        }

        const newDoctor = { name, title };
        setDoctors([...doctors, newDoctor]);

        setName('');
        setTitle('');
        navigate('/doctorlist');
    };
    return(
        <div class="doctorblock">
        <h1>Add the details of a new Doctor here</h1>
         <form class="doctorform" onSubmit={handleSubmit}>
         <h2>Add Doctor</h2>
       Doctor's Name: <input type="text" placeholder="Please enter your name:" value={name} onChange={(e)=>setName(e.target.value)}/><br/>
       Doctor's Title: <input type="text" placeholder="Please enter your title:" value={title} onChange={(e)=>setTitle(e.target.value)}/><br/>
        <button type="submit">Submit</button>
    </form>
    </div>
    );
}

export default Doctors;