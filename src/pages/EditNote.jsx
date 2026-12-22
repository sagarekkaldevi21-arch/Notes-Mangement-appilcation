
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();

  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  const note = notes.find((n) => n.id === Number(id));

  const [title, setTitle] = useState(note?.title || "");
  const [description, setDescription] = useState(
    note?.description || ""
  );

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedNotes = notes.map((n) =>
      n.id === Number(id)
        ? { ...n, title, description }
        : n
    );

    localStorage.setItem(
      "notes",
      JSON.stringify(updatedNotes)
    );

    navigate("/");
  };

  if (!note) {
    return <h2>Note not found!</h2>;
  }

  return (
    <div className="container">
      <h1>Edit Note</h1>

      <form onSubmit={handleUpdate}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Update Note</button>
      </form>
    </div>
  );
}

export default EditNote;