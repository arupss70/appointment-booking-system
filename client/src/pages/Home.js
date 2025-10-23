import React, { useState, useEffect } from 'react';
import Calendar from '../components/Calendar';
import AppointmentForm from '../components/AppointmentForm';
import axios from 'axios';

function Home() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    const res = await axios.get('http://localhost:5000/api/appointments');
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <div>
      <h1>Appointment Booking System</h1>
      <AppointmentForm onAdd={fetchAppointments} />
      <Calendar appointments={appointments} />
    </div>
  );
}

export default Home;
