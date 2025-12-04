import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Crud.css"; // 👈 activar estilo profesional

function Ninos() {
  const [ninos, setNinos] = useState([]);
  const [responsables, setResponsables] = useState([]);

  const [form, setForm] = useState({
    id_nino: null,
    nombre: "",
    apellido: "",
    fecha_nacimiento: "",
    genero: "",
    responsable: "",
  });

  const cargar = async () => {
    setNinos((await api.get("ninos/")).data);
    setResponsables((await api.get("responsables/")).data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (e) => {
    e.preventDefault();

    if (form.id_nino) {
      await api.put(`ninos/${form.id_nino}/`, form);
    } else {
      await api.post("ninos/", form);
    }

    setForm({
      id_nino: null,
      nombre: "",
      apellido: "",
      fecha_nacimiento: "",
      genero: "",
      responsable: "",
    });

    cargar();
  };

  const editar = (n) => {
    setForm(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar registro?")) return;
    await api.delete(`ninos/${id}/`);
    cargar();
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Niños</h2>

      {/* FORMULARIO */}
      <div className="card shadow-sm mb-4 border-0">
        <div className="card-header bg-primary text-white">
          <strong>{form.id_nino ? "Editar Niño" : "Registrar Niño"}</strong>
        </div>

        <div className="card-body">
          <form onSubmit={guardar}>

            {/* Nombre */}
            <label className="fw-semibold">Nombre</label>
            <input
              className="form-control mb-3"
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />

            {/* Apellido */}
            <label className="fw-semibold">Apellido</label>
            <input
              className="form-control mb-3"
              placeholder="Apellido"
              value={form.apellido}
              onChange={(e) => setForm({ ...form, apellido: e.target.value })}
              required
            />

            {/* Fecha nacimiento */}
            <label className="fw-semibold">Fecha de nacimiento</label>
            <input
              type="date"
              className="form-control mb-3"
              value={form.fecha_nacimiento}
              onChange={(e) =>
                setForm({ ...form, fecha_nacimiento: e.target.value })
              }
              required
            />

            {/* Género */}
            <label className="fw-semibold">Género</label>
            <select
              className="form-control mb-3"
              value={form.genero}
              onChange={(e) => setForm({ ...form, genero: e.target.value })}
              required
            >
              <option value="">Seleccione género</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>

            {/* Responsable */}
            <label className="fw-semibold">Responsable</label>
            <select
              className="form-control mb-4"
              value={form.responsable}
              onChange={(e) =>
                setForm({ ...form, responsable: e.target.value })
              }
              required
            >
              <option value="">Seleccione Responsable</option>
              {responsables.map((r) => (
                <option key={r.id_responsable} value={r.id_responsable}>
                  {r.nombre} {r.apellido}
                </option>
              ))}
            </select>

            {/* Botones */}
            <button className="btn btn-primary px-4">
              {form.id_nino ? "Actualizar" : "Guardar"}
            </button>

            {form.id_nino && (
              <button
                type="button"
                className="btn btn-secondary ms-2 px-4"
                onClick={() =>
                  setForm({
                    id_nino: null,
                    nombre: "",
                    apellido: "",
                    fecha_nacimiento: "",
                    genero: "",
                    responsable: "",
                  })
                }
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
          <strong>Listado de Niños Registrados</strong>
        </div>

        <div className="card-body p-0">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Nombre</th>
                <th>Fecha Nacimiento</th>
                <th>Género</th>
                <th>Responsable</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {ninos.map((n) => (
                <tr key={n.id_nino}>
                  <td>{n.nombre} {n.apellido}</td>
                  <td>{n.fecha_nacimiento}</td>
                  <td>{n.genero}</td>
                  <td>{n.responsable_nombre}</td>

                  <td className="text-center">
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => editar(n)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminar(n.id_nino)}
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

export default Ninos;
