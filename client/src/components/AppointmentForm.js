import React, { useState } from 'react';
import axios from 'axios';

function AppointmentForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/appointments', { title, date, description });
    setTitle('');
    setDate('');
    setDescription('');
    onAdd();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} required />
      <input type="text" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button type="submit">Add Appointment</button>
    </form>
  );
}

export default AppointmentForm;

