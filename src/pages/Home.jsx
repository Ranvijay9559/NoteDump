import React, { useState } from 'react'

const Home = ({ notes, setNotes }) => {
  const[title, setTitle] = useState("");
  const[noteText, setNoteText] = useState("");

  function handleAddNote (){
    if(noteText.trim() == '') return;
    setNotes([{title, text: noteText, isEditing: false }, ...notes]);
    setTitle("");
    setNoteText("");
  }

  return (
    <>
      <div className='flex flex-col p-10 items-center justify-center'>
        <div className='mt-5 mb-10'>
          <h1 className='font-bold mb-2 text-8xl'>Welcome to Notes App</h1>
          <p className='text-2xl'>
            This is your home page. You can add, edit, and manage your notes here.
          </p>
        </div>
        <div className='mb-5'>
          <input 
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='border-2 border-gray-300 focus:outline-none p-2' 
            placeholder='Enter Title..'
          />
        </div>
        <div className='flex flex-col gap-5 items-center'>
          <div>
            <textarea
              type="text"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              className='border-2 border-gray-300 rounded-lg p-2 2xl:w-300 h-100 focus:outline-none focus:ring-2 focus:ring-green-400 sm:w-100'
              placeholder='Write your Note...'
            />
          </div>
          <div>
            <button
            onClick={handleAddNote}
              className='bg-green-400 font-bold text-white px-5 py-2 rounded-3xl cursor-pointer' 
            >
              Add Note
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home