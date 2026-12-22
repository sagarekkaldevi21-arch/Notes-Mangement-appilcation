import { Link } from "react-router-dom";

function Home() {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    localStorage.setItem("notes", JSON.stringify(updatedNotes));

    window.location.reload();
  };

  return (
    <div className="container">
      <h1>My Notes</h1>

      <Link to="/add">+ Add New Note</Link>

      <div className="notes">
        {notes.map((note) => (
          <div className="card" key={note.id}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>

            <Link to={`/note/${note.id}`}>View</Link>

            <Link to={`/edit/${note.id}`}>Edit</Link>

            <button onClick={() => deleteNote(note.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;