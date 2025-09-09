import React from 'react'

const About = () => {
  return (
    <>
      <div className="p-10 flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold mb-6">About Notes App</h1>
        <p className="text-lg max-w-2xl leading-relaxed">
          The <span className="font-semibold">Notes App</span> is a simple and easy-to-use 
          tool for writing down your thoughts, tasks, and reminders. 
          With this app, you can create, edit, and manage notes 
          in an organized way.
        </p>
        <p className="text-lg max-w-2xl leading-relaxed mt-4">
          This project was built using <span className="font-semibold">React</span> and 
          <span className="font-semibold"> Tailwind CSS</span> to provide a clean and responsive 
          design. The goal is to practice and learn modern web development concepts while 
          creating something useful.
        </p>
        <p className="text-lg max-w-2xl leading-relaxed mt-4">
          Future versions of this app will include features like search, categories, 
          editing existing notes, and saving notes permanently using a backend and database.
        </p>
      </div>
    </>
  )
}

export default About