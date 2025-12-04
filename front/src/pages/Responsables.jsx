import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Crud.css"; // 👈 activar estilo profesional

function Responsables() {
  const [responsables, setResponsables] = useState([]);

  const [form, setForm] = useState({
    id_responsable: null,
    nombre: "",
    telefono: "",
    relacion: "",
  });

  const cargar = async () => {
    setResponsables((await api.get("responsables/")).data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (e) => {
    e.preventDefault();

    if (form.id_responsable) {
      await api.put(`responsables/${form.id_responsable}/`, form);
    } else {
      await api.post("responsables/", form);
    }

    setForm({
      id_responsable: null,
      nombre: "",
      telefono: "",
      relacion: "",
    });

    cargar();
  };

  const editar = (r) => {
    setForm(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar responsable?")) return;
    await api.delete(`responsables/${id}/`);
    cargar();
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Responsables</h2>

      <div className="row g-4">
        {/* FORMULARIO */}
        <div className="col-12 col-xl-4 col-lg-5">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-header bg-primary text-white">
              <strong>{form.id_responsable ? "Editar Responsable" : "Registrar Responsable"}</strong>
            </div>

            <div className="card-body">
              <form onSubmit={guardar}>

                {/* Nombre */}
                <label className="fw-semibold">Nombre</label>
                <input
                  className="form-control mb-3"
                  placeholder="Nombre completo"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                />

                {/* Teléfono */}
                <label className="fw-semibold">Teléfono</label>
                <input
                  className="form-control mb-3"
                  placeholder="Ej: 099123456"
                  value={form.telefono}
                  onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                  required
                />

                {/* Relación */}
                <label className="fw-semibold">Relación</label>
                <input
                  className="form-control mb-4"
                  placeholder="Madre, padre, tío/a..."
                  value={form.relacion}
                  onChange={(e) => setForm({ ...form, relacion: e.target.value })}
                  required
                />

                <button className="btn btn-primary px-4">
                  {form.id_responsable ? "Actualizar" : "Guardar"}
                </button>

                {form.id_responsable && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2 px-4"
                    onClick={() =>
                      setForm({
                        id_responsable: null,
                        nombre: "",
                        telefono: "",
                        relacion: "",
                      })
                    }
                  >
                    Cancelar
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* TABLA */}
        <div className="col-12 col-xl-8 col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-dark text-white">
              <strong>Listado de Responsables</strong>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Nombre</th>
                      <th>Teléfono</th>
                      <th>Relación</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {responsables.map((r) => (
                      <tr key={r.id_responsable}>
                        <td>{r.nombre}</td>
                        <td>{r.telefono}</td>
                        <td>{r.relacion}</td>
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
        </div>
      </div>

    </div>
  );
}

export default Responsables;
