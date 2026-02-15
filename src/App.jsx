// Importa el hook de estado de React.
import { useState } from 'react'
// Importa los estilos del componente.
import './App.css'
// Importa el componente hijo.
import NoteItem from './components/NoteItem'

// Declara el componente principal.
function App() {
  // Estado con la lista de notas.
  const [notes, setNotes] = useState([
    // Nota inicial de ejemplo.
    { id: 1, text: 'Nota de ejemplo 1', completed: false },
    // Segunda nota inicial.
    { id: 2, text: 'Nota de ejemplo 2', completed: true },
  // Cierra la inicializacion de notas.
  ])
  // Estado para el texto de la nueva nota.
  const [newNote, setNewNote] = useState('')
  // Estado para el filtro de busqueda.
  const [searchText, setSearchText] = useState('')
  // Estado para mostrar notas activas.
  const [showActive, setShowActive] = useState(true)
  // Estado para mostrar notas completadas.
  const [showInactive, setShowInactive] = useState(true)

  // Handler para el submit del formulario.
  const addNote = (e) => {
    // Evita la recarga de la pagina.
    e.preventDefault()
    // Solo agrega si hay texto.
    if (newNote.trim()) {
      // Actualiza el estado de notas.
      setNotes([
        // Mantiene las notas anteriores.
        ...notes,
        // Crea la nueva nota.
        {
          // Usa timestamp como id.
          id: Date.now(),
          // Usa el texto ingresado.
          text: newNote,
          // Empieza como no completada.
          completed: false,
        // Cierra el objeto nota.
        },
      // Cierra el nuevo arreglo de notas.
      ])
      // Limpia el input.
      setNewNote('')
    // Cierra la condicion de texto valido.
    }
  // Cierra el handler de agregar.
  }

  // Handler para alternar completada.
  const toggleNote = (id) => {
    // Actualiza la lista de notas.
    setNotes(
      // Recorre todas las notas.
      notes.map((note) =>
        // Cambia solo la nota con ese id.
        note.id === id ? { ...note, completed: !note.completed } : note
      // Cierra el map.
      )
    // Cierra la actualizacion de notas.
    )
  // Cierra el handler de toggle.
  }

  // Handler para eliminar notas.
  const deleteNote = (id) => {
    // Filtra la nota seleccionada.
    setNotes(notes.filter((note) => note.id !== id))
  // Cierra el handler de borrar.
  }

  // Genera la lista filtrada.
  const filteredNotes = notes.filter((note) => {
    // Coincide con la busqueda.
    const matchesSearch = note.text.toLowerCase().includes(searchText.toLowerCase())
    // Determina si pasa el filtro de estado.
    const matchesStatus =
      // Evalúa activos y completados.
      (showActive && !note.completed) || (showInactive && note.completed)
    // Devuelve si la nota pasa ambos filtros.
    return matchesSearch && matchesStatus
  // Cierra el filtro principal.
  })

  // Inicia el render.
  return (
    <>
      {/* Contenedor general con fondo */}
      <div className="app">
        {/* Tarjeta central */}
        <div className="container">
          {/* Titulo principal */}
          <h1>📝 Mis Notas</h1>

          {/* Formulario para agregar */}
          <form onSubmit={addNote} className="add-note-form">
            {/* Input de nueva nota */}
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Añadir una nueva nota..."
              className="note-input"
            />
            {/* Boton de envio */}
            <button type="submit" className="add-button">Añadir Nota</button>
          {/* Fin del formulario */}
          </form>

          {/* Bloque de filtros */}
          <div className="filters">
            {/* Input de busqueda */}
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Buscar notas..."
              className="search-input"
            />
            {/* Contenedor de checkboxes */}
            <div className="checkbox-filters">
              {/* Etiqueta de activas */}
              <label className="checkbox-label">
                {/* Checkbox activas */}
                <input
                  type="checkbox"
                  checked={showActive}
                  onChange={(e) => setShowActive(e.target.checked)}
                />
                {/* Texto activas */}
                <span>Activas</span>
              {/* Fin etiqueta activas */}
              </label>
              {/* Etiqueta de completadas */}
              <label className="checkbox-label">
                {/* Checkbox completadas */}
                <input
                  type="checkbox"
                  checked={showInactive}
                  onChange={(e) => setShowInactive(e.target.checked)}
                />
                {/* Texto completadas */}
                <span>Completadas</span>
              {/* Fin etiqueta completadas */}
              </label>
            {/* Fin contenedor checkboxes */}
            </div>
          {/* Fin bloque filtros */}
          </div>

          {/* Contenedor de lista */}
          <div className="notes-list">
            {/* Si no hay notas filtradas */}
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
          {/* Fin contenedor lista */}
          </div>

          {/* Bloque de estadisticas */}
          <div className="stats">
            {/* Texto de resumen */}
            <span>
              {/* Texto con los conteos */}
              Total: {notes.length} | Activas: {notes.filter((n) => !n.completed).length} | Completadas: {notes.filter((n) => n.completed).length}
            {/* Fin texto resumen */}
            </span>
          {/* Fin estadisticas */}
          </div>
        {/* Fin tarjeta */}
        </div>
      {/* Fin contenedor general */}
      </div>
    </>
  )
  // Fin del componente.
}

// Exporta el componente principal.
export default App