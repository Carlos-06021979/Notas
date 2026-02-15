// Componente hijo que demuestra el uso de props y eventos
function NoteItem({ note, onToggle, onDelete }) {
  // Props recibidas:
  // - note: objeto con {id, text, completed}
  // - onToggle: función callback para manejar el cambio de estado
  // - onDelete: función callback para eliminar la nota

  return (
    <div className={`note-item ${note.completed ? 'completed' : ''}`}>
      <div className="note-content">
        <input
          type="checkbox"
          checked={note.completed}
          onChange={() => onToggle(note.id)} // Emite evento al padre
          className="note-checkbox"
        />
        <span className="note-text">{note.text}</span>
      </div>
      <button
        onClick={() => onDelete(note.id)} // Emite evento al padre
        className="delete-button"
      >
        Eliminar
      </button>
    </div>
  )
}

export default NoteItem
