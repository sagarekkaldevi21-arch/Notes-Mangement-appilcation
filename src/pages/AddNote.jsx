import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddNote() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const notes = JSON.parse(localStorage.getItem("notes")) || [];

    const newNote = {
      id: Date.now(),
      title,
      description,
    };

    localStorage.setItem(
      "notes",
      JSON.stringify([...notes, newNote])
    );

    navigate("/");
  };

  return (
    <div className="container">
      <h1>Add New Note</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">Save Note</button>
      </form>
    </div>
  );
}

export default AddNote;