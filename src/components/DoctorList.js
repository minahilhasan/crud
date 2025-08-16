import React, { useState } from 'react';

function DoctorsList({ doctors, setDoctors }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editName, setEditName] = useState('');
  const [editTitle, setEditTitle] = useState('');

  const startEditing = (index) => {
    setEditingIndex(index);
    setEditName(doctors[index].name);
    setEditTitle(doctors[index].title);
  };

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editTitle.trim()) {
      alert("Please enter both name and title.");
      return;
    }
    const updatedDoctors = [...doctors];
    updatedDoctors[editingIndex] = { name: editName, title: editTitle };
    setDoctors(updatedDoctors);
    setEditingIndex(null);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
  };

  const deleteDoctor = (index) => {
    const confirmed = window.confirm(`Are you sure you want to delete ${doctors[index].name}?`);
    if (confirmed) {
      const updatedDoctors = doctors.filter((_, i) => i !== index);
      setDoctors(updatedDoctors);
    }
  };

  return (
    <div>
      <h1>Doctors on Panel</h1>
      {doctors.length === 0 ? (
        <p>No doctors added yet.</p>
      ) : (
        <ul>
          {doctors.map((doc, index) => (
            <li key={index}>
              {editingIndex === index ? (
                <form onSubmit={saveEdit} style={{ display: 'inline' }}>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Name"/>
                  <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} placeholder="Title" /><>         </>
                  <button type="submit">Save</button><>         </>
                  <button type="button" onClick={cancelEdit}>Cancel</button>
                </form>
              ) : (
                <>
                <div class="doctorCard">
                    <h2>Doctor # {index+1}</h2>
                  Doctor's Name: <i>{doc.name}</i> <br/>
                  Doctor's Title: <i>{doc.title}</i>{" "}
                  <br/>
                  <button onClick={() => startEditing(index)}>Edit</button>{" "}
                  <button onClick={() => deleteDoctor(index)}>Delete</button>
                </div>
                <br/>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DoctorsList;
