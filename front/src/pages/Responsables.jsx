import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Crud.css"; // 👈 activar estilo profesional

export default function Responsables() {
  const [lista, setLista] = useState([]);

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [cedula, setCedula] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");

  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/responsables/");
    setLista(res.data);
  };

  const limpiar = () => {
    setNombre("");
    setApellido("");
    setCedula("");
    setTelefono("");
    setDireccion("");
    setEditando(false);
    setIdEditando(null);
  };

  const guardar = async (e) => {
    e.preventDefault();

    if (!nombre || !apellido || !cedula) {
      alert("Nombre, apellido y cédula son obligatorios.");
      return;
    }

    const datos = { nombre, apellido, cedula, telefono, direccion };

    if (editando) {
      await axios.put(
        `http://127.0.0.1:8000/api/responsables/${idEditando}/`,
        datos
      );
    } else {
      await axios.post("http://127.0.0.1:8000/api/responsables/", datos);
    }

    cargar();
    limpiar();
  };

  const editar = (item) => {
    setEditando(true);
    setIdEditando(item.id_responsable);

    setNombre(item.nombre);
    setApellido(item.apellido);
    setCedula(item.cedula);
    setTelefono(item.telefono || "");
    setDireccion(item.direccion || "");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar responsable?")) {
      await axios.delete(`http://127.0.0.1:8000/api/responsables/${id}/`);
      cargar();
    }
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Responsables</h2>

      {/* FORMULARIO */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-header bg-primary text-white">
          <strong>{editando ? "Editar Responsable" : "Registrar Responsable"}</strong>
        </div>

        <div className="card-body">
          <form onSubmit={guardar}>

            {/* Nombre */}
            <label className="fw-semibold">Nombre</label>
            <input
              className="form-control mb-3"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            {/* Apellido */}
            <label className="fw-semibold">Apellido</label>
            <input
              className="form-control mb-3"
              placeholder="Apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              required
            />

            {/* Cédula */}
            <label className="fw-semibold">Cédula</label>
            <input
              className="form-control mb-3"
              placeholder="Cédula"
              value={cedula}
              onChange={(e) => setCedula(e.target.value)}
              required
            />

            {/* Teléfono */}
            <label className="fw-semibold">Teléfono (opcional)</label>
            <input
              className="form-control mb-3"
              placeholder="Teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />

            {/* Dirección */}
            <label className="fw-semibold">Dirección (opcional)</label>
            <input
              className="form-control mb-4"
              placeholder="Dirección"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            />

            {/* Botones */}
            <button className="btn btn-primary px-4">
              {editando ? "Guardar Cambios" : "Guardar"}
            </button>

            {editando && (
              <button
                type="button"
                className="btn btn-secondary ms-2 px-4"
                onClick={limpiar}
              >
                Cancelar
              </button>
            )}

          </form>
        </div>
      </div>

      {/* TABLA */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-dark text-white">
          <strong>Listado de Responsables Registrados</strong>
        </div>

        <div className="card-body p-0">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Cédula</th>
                <th>Teléfono</th>
                <th>Dirección</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {lista.map((r) => (
                <tr key={r.id_responsable}>
                  <td>{r.id_responsable}</td>
                  <td>{r.nombre} {r.apellido}</td>
                  <td>{r.cedula}</td>
                  <td>{r.telefono || "-"}</td>
                  <td>{r.direccion || "-"}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editar(r)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminar(r.id_responsable)}
                    >
                      Eliminar
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}
