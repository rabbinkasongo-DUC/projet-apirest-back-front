import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ContactList from './components/ContactCard/ContactList'
import Add from './components/Add/Add';
import NavBar from './components/NavBar/NavBar';
import Error from './Page/Error/Error';
import Edit from './components/Edit/Edit';
import './App.css';
import Register from './Page/Register/Register';

function App() {
  return (
    <div className="App">
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ContactList />} />
          <Route path="/add" element={<Add />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="*" element={<Error />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
