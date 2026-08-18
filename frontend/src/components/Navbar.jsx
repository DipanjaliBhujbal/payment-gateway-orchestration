import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link to="/dashboard">
          Payment Orchestration
        </Link>
      </div>

      <div className="navbar-right">
        <span>
          {user?.name || "User"}
        </span>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}