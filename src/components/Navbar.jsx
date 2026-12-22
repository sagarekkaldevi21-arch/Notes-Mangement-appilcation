import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Notes App</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Note</Link>
      </div>
    </nav>
  );
}

export default Navbar;