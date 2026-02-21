import {useState} from 'react'
import NoteItem from '../NoteItem'
import './index.css'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [noteText, setNoteText] = useState('')
  const [notesList, setNotesList] = useState([])

  const onChangeNoteText = event => setNoteText(event.target.value)

  const onChangeTitle = event => setTitle(event.target.value)

  const onAddNote = event => {
    event.preventDefault()
    const newNote = {
      id: Date.now(),
      title,
      noteText,
    }
    setNotesList(prevList => [...prevList, newNote])
    setTitle('')
    setNoteText('')
  }

  const renderNotes = () => (
    <ul className="notes-list">
      {notesList.map(eachNote => (
        <NoteItem key={eachNote.id} noteDetails={eachNote} />
      ))}
    </ul>
  )

  const renderEmptyNotesView = () => (
    <div className="empty-notes-view-container">
      <img
        className="empty-notes-image"
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <h1 className="empty-notes-heading">No Notes Yet</h1>
      <p className="empty-notes-description">Notes you add will appear here</p>
    </div>
  )

  return (
    <div className="main-container">
      <div className="notes-container">
        <h1 className="heading">Notes</h1>
        <form className="form" onSubmit={onAddNote}>
          <input
            type="text"
            className="title-input"
            placeholder="Title"
            value={title}
            onChange={onChangeTitle}
          />
          <textarea
            className="note-textarea"
            placeholder="Take a Note..."
            value={noteText}
            onChange={onChangeNoteText}
            rows="3"
          />
          <button className="add-button" type="submit">
            Add
          </button>
        </form>
        {notesList.length == 0 ? renderEmptyNotesView() : renderNotes()}
      </div>
    </div>
  )
}

export default Notes
