import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React, { useEffect, useState } from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Notes from './pages/Notes'
import Header from './components/Header'

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home notes={notes} setNotes={setNotes} />} />
        <Route path='/about' element={<About/>} />
        <Route path='/notes' element={<Notes notes={notes} setNotes={setNotes} />} />
      </Routes>
    </>
  )
}

export default App