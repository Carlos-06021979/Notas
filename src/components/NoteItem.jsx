// Componente hijo que demuestra el uso de props y eventos.
// Declara el componente y sus props.
function NoteItem({ note, onToggle, onDelete }) {
  // Props recibidas:
  // - note: objeto con {id, text, completed}
  // - onToggle: funcion callback para manejar el cambio de estado
  // - onDelete: funcion callback para eliminar la nota

  // Inicia el render.
  return (
    <>
      {/* Contenedor de nota */}
      <div className={`note-item ${note.completed ? 'completed' : ''}`}>
        {/* Contenido principal */}
        <div className="note-content">
          {/* Checkbox de completada */}
          <input
            type="checkbox"
            checked={note.completed}
            onChange={() => onToggle(note.id)}
            className="note-checkbox"
          />
          {/* Texto de la nota */}
          <span className="note-text">{note.text}</span>
          {/* Fin contenido principal */}
        </div>
        {/* Boton eliminar */}
        <button
          onClick={() => onDelete(note.id)}
          className="delete-button"
        >
          {/* Texto del boton */}
          Eliminar
          {/* Fin del boton */}
        </button>
        {/* Fin contenedor de nota */}
      </div>
    </>
  )
  // Fin del return.
  // Fin del componente.
}

// Exporta el componente.
export default NoteItem
