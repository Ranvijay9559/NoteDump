import React from 'react'

const Notes = ({notes, setNotes}) => {
  function handleDelete(indexToDelete){
    const updatedNotes = notes.filter((_, index) => index !== indexToDelete);
    setNotes(updatedNotes);
  }

  function toggleEdit(indexToEdit){
    const updatedNotes = notes.map((note, i) => 
      i === indexToEdit ? { ...note, isEditing: !note.isEditing } : note
    );
    setNotes(updatedNotes);
  }

  function handleChange(index, field, value){
    const updatedNote = notes.map((note, i) =>
      i === index ? {...note, [field]: value } : note
    );
    setNotes(updatedNote)
  }

  return (
    <>
      <div className='p-10'>
        <h1 className='text-5xl font-bold mb-6'>Your Notes</h1>

        {notes.length === 0 ? (
          <p className='text-gray-600'>No notes yet. Add some!</p>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note, index) => (
              <div
                key={index}
                className='flex flex-col p-4 bg-white border rounded-lg shadow hover:shadow-lg transition'
              >
                <div className='flex flex-row justify-between gap-2'>
                  {note.isEditing ? (
                    <input
                      type='text'
                      value={note.title}
                      onChange={(e) => handleChange(index, 'title', e.target.value)}
                      className="border px-2 py-1 rounded mb-2 flex-1"
                    />
                  ) : (
                    note.title && (
                    <h2 className='font-bold text-xl mb-2'>
                      {note.title}
                    </h2>
                    )
                  )}
                  <div>
                    <button 
                      onClick={() => toggleEdit(index)}
                      className='border bg-green-500 text-white rounded-3xl px-2 py-1 font-bold cursor-pointer'>
                        {note.isEditing ? 'Save' : 'Edit'}
                    </button>
                    <button 
                      onClick={() => handleDelete(index)}
                      className='border bg-red-500 text-white rounded-3xl px-2 py-1 font-bold cursor-pointer'>
                        Delete
                    </button>
                  </div>
                </div>
                <div className='flex'>
                  {note.isEditing ? (
                    <textarea 
                      value={note.text}
                      onChange={(e) => handleChange(index, 'text', e.target.value)}
                      className="border px-2 py-1 rounded w-full"
                    />
                  ) : (
                    <p className='text-gray-700'>{note.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Notes