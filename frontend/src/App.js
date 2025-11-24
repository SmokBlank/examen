import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import RegistrarNota from './components/RegistrarNota';
import ConsultarNotas from './components/ConsultarNotas';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="header">
          <h1>Sistema de Notas</h1>
        </header>
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registrar" element={<RegistrarNota />} />
            <Route path="/estudiante/:id" element={<ConsultarNotas />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;