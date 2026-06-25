import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import ConsumerForm from './pages/ConsumerForm';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />}         />
        <Route path="/menu"       element={<Menu />}         />
        <Route path="/consumers"  element={<ConsumerForm />} />
        <Route path="/dashboard"  element={<Dashboard />}    />
      </Routes>
    </Router>
  );
}

export default App;
