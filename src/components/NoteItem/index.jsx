import './index.css'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, noteText} = noteDetails

  return (
    <li className="list-item">
      <h1 className="title">{title}</h1>
      <p className="note">{noteText}</p>
    </li>
  )
}

export default NoteItem
