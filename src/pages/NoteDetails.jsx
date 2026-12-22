
import { Link, useParams } from "react-router-dom";

function NoteDetails() {
  const { id } = useParams();

  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const note = notes.find((n) => n.id === Number(id));

  if (!note) {
    return <h2>Note not found!</h2>;
  }

  return (
    <div className="container">
      <h1>{note.title}</h1>

      <p>{note.description}</p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NoteDetails;