import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import useAuth from "../hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-section">
        <Navbar />

        <main className="content">
          <h1>Profile</h1>

          <div className="card profile-card">
            <div className="detail-row">
              <strong>Name</strong>

              <span>
                {user?.name || "N/A"}
              </span>
            </div>

            <div className="detail-row">
              <strong>Email</strong>

              <span>
                {user?.email || "N/A"}
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}