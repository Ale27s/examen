import { Link, Outlet } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="d-flex">
      
      {/* SIDEBAR */}
      <aside className="sidebar bg-dark text-white p-3">
        <h3 className="text-center mb-4">Vacunación</h3>

        <nav className="nav flex-column">
          <Link className="nav-link text-white" to="/dosis">Dosis</Link>
          <Link className="nav-link text-white" to="/vacunas">Vacunas</Link>
          <Link className="nav-link text-white" to="/ninos">Niños</Link>
          <Link className="nav-link text-white" to="/responsables">Responsables</Link>
          <Link className="nav-link text-white" to="/centros">Centros de Salud</Link>
          <Link className="nav-link text-white" to="/aplicaciones">Aplicaciones</Link>
        </nav>
      </aside>

      {/* CONTENIDO */}
      <main className="content flex-grow-1 p-4">
        <Outlet />
      </main>

    </div>
  );
}
