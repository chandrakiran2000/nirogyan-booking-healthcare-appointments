import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import DoctorProfile from './components/DoctorProfile';
import BookAppointment from './components/BookAppointment';

import './App.css';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctor/:id/' element={<DoctorProfile />} />
        <Route path='/appointmentForm/:id' element={<BookAppointment />} />
      </Routes>
    </Router>
    
  );
}

export default App;
