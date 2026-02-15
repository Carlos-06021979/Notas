import { useState } from 'react'
import './App.css'
import NoteItem from './components/NoteItem'

function App() {
  const [notes, setNotes] = useState([
    { id: 1, text: 'Nota de ejemplo 1', completed: false },
    { id: 2, text: 'Nota de ejemplo 2', completed: true },
  ])
  const [newNote, setNewNote] = useState('')
  const [searchText, setSearchText] = useState('')
  const [showActive, setShowActive] = useState(true)
  const [showInactive, setShowInactive] = useState(true)

  const addNote = (e) => {
    e.preventDefault()
    if (newNote.trim()) {
      setNotes([
        ...notes,
        {
          id: Date.now(),
          text: newNote,
          completed: false,
        },
      ])
      setNewNote('')
    }
  }

  const toggleNote = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    )
  }

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = note.text.toLowerCase().includes(searchText.toLowerCase())
    const matchesStatus =
      (showActive && !note.completed) || (showInactive && note.completed)
    return matchesSearch && matchesStatus
  })

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Mis Notas</h1>

        {/* Add Note Form */}
        <form onSubmit={addNote} className="add-note-form">
          <input
            type="text"
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Añadir una nueva nota..."
            className="note-input"
          />
          <button type="submit" className="add-button">
            Añadir Nota
          </button>
        </form>

        {/* Filters */}
        <div className="filters">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Buscar notas..."
            className="search-input"
          />
          <div className="checkbox-filters">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showActive}
                onChange={(e) => setShowActive(e.target.checked)}
              />
              <span>Activas</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={showInactive}
                onChange={(e) => setShowInactive(e.target.checked)}
              />
              <span>Completadas</span>
            </label>
          </div>
        </div>

        {/* Notes List */}
        <div className="notes-list">
          {filteredNotes.length === 0 ? (
            <p className="no-notes">No se encontraron notas</p>
          ) : (
            filteredNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onToggle={toggleNote}
                onDelete={deleteNote}
              />
            ))
          )}
        </div>

        {/* Stats */}
        <div className="stats">
          <span>
            Total: {notes.length} | Activas: {notes.filter((n) => !n.completed).length} |
            Completadas: {notes.filter((n) => n.completed).length}
          </span>
        </div>
      </div>
    </div>
  )
}

export default App
