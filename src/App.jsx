import React, { useState } from 'react';

const App = () => {
  const [notes, setNotes] = useState([]);
  const [noteInput, setNoteInput] = useState('');

  const addNote = () => {
    if (noteInput.trim() !== '') {
      setNotes([...notes, noteInput]);
      setNoteInput('');
    }
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  const editNote = (index, newContent) => {
    const newNotes = notes.map((note, i) => (i === index ? newContent : note));
    setNotes(newNotes);
  };

  return (
    <div>
      <h1>Student Notes App</h1>
      <input
        type="text"
        value={noteInput}
        onChange={(e) => setNoteInput(e.target.value)}
        placeholder="Enter your note"
      />
      <button onClick={addNote}>Add Note</button>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            <input
              type="text"
              value={note}
              onChange={(e) => editNote(index, e.target.value)}
            />
            <button onClick={() => deleteNote(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App; 
