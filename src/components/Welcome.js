import React from 'react';
import { Link } from 'react-router-dom';
import '../index.css';

function Welcome()
{
    return(
    <div class="welcomeblock">
        <h1>Welcome to Hospital Management System</h1>
        <p>This webpage is used to add all the doctors present in our hospital. </p>
        <Link to ="/doctors"><button id="gotoDoctor">Add Doctors</button></Link>
    </div>
    );
}

export default Welcome;