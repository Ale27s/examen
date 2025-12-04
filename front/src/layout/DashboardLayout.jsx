import { Link, Outlet } from "react-router-dom";
import "./dashboard.css";

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      
      {/* Sidebar */}
      <aside className="sidebar shadow">
        <h2 className="logo">Vacunas</h2>

        <nav>
          <ul>
            <li><Link to="/ninos">Niños</Link></li>
            <li><Link to="/responsables">Responsables</Link></li>
            <li><Link to="/vacunas">Vacunas</Link></li>
            <li><Link to="/dosis">Dosis</Link></li>
            <li><Link to="/centros">Centros de Salud</Link></li>
            <li><Link to="/aplicaciones">Aplicaciones</Link></li>
          </ul>
        </nav>
      </aside>

      {/* Contenido */}
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;
