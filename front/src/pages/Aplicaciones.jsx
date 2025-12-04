import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Crud.css";

function Aplicaciones() {
  const [aplicaciones, setAplicaciones] = useState([]);
  const [ninos, setNinos] = useState([]);
  const [dosis, setDosis] = useState([]);
  const [centros, setCentros] = useState([]);

  const [form, setForm] = useState({
    id_aplicacion: null,
    nino: "",
    dosis: "",
    centro: "",
    fecha_aplicacion: "",
    profesional: "",
  });

  // Cargar datos iniciales
  const cargar = async () => {
    setAplicaciones((await api.get("aplicaciones/")).data);
    setNinos((await api.get("ninos/")).data);
    setDosis((await api.get("dosis/")).data);
    setCentros((await api.get("centros/")).data);
  };

  useEffect(() => {
    cargar();
  }, []);

  // Guardar / actualizar
  const guardar = async (e) => {
    e.preventDefault();
    if (form.id_aplicacion) {
      await api.put(`aplicaciones/${form.id_aplicacion}/`, form);
    } else {
      await api.post("aplicaciones/", form);
    }
    resetForm();
    cargar();
  };

  // Editar
  const editar = (a) => {
    setForm(a);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Eliminar
  const eliminar = async (id) => {
    if (!confirm("¿Eliminar aplicación?")) return;
    await api.delete(`aplicaciones/${id}/`);
    cargar();
  };

  // Reset form
  const resetForm = () => {
    setForm({
      id_aplicacion: null,
      nino: "",
      dosis: "",
      centro: "",
      fecha_aplicacion: "",
      profesional: "",
    });
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Aplicaciones de Vacunas</h2>

      <div className="row g-4">
        {/* FORMULARIO */}
        <div className="col-12 col-xl-4 col-lg-5">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-header bg-primary text-white">
              <strong>{form.id_aplicacion ? "Editar Aplicación" : "Registrar Nueva Aplicación"}</strong>
            </div>

            <div className="card-body">
              <form onSubmit={guardar}>

                {/* Niño */}
                <label className="fw-semibold">Niño</label>
                <select
                  className="form-control mb-3"
                  value={form.nino}
                  onChange={(e) => setForm({ ...form, nino: e.target.value })}
                  required
                >
                  <option value="">Seleccione</option>
                  {ninos.map((n) => (
                    <option key={n.id_nino} value={n.id_nino}>
                      {n.nombre} {n.apellido}
                    </option>
                  ))}
                </select>

                {/* Dosis */}
                <label className="fw-semibold">Dosis</label>
                <select
                  className="form-control mb-3"
                  value={form.dosis}
                  onChange={(e) => setForm({ ...form, dosis: e.target.value })}
                  required
                >
                  <option value="">Seleccione</option>
                  {dosis.map((d) => (
                    <option key={d.id_dosis} value={d.id_dosis}>
                      {d.vacuna_nombre} — {d.nombre}
                    </option>
                  ))}
                </select>

                {/* Centro */}
                <label className="fw-semibold">Centro de Salud</label>
                <select
                  className="form-control mb-3"
                  value={form.centro}
                  onChange={(e) => setForm({ ...form, centro: e.target.value })}
                  required
                >
                  <option value="">Seleccione</option>
                  {centros.map((c) => (
                    <option key={c.id_centro} value={c.id_centro}>
                      {c.nombre}
                    </option>
                  ))}
                </select>

                {/* Fecha */}
                <label className="fw-semibold">Fecha de Aplicación</label>
                <input
                  type="date"
                  className="form-control mb-3"
                  value={form.fecha_aplicacion}
                  onChange={(e) => setForm({ ...form, fecha_aplicacion: e.target.value })}
                  required
                />

                {/* Profesional */}
                <label className="fw-semibold">Profesional</label>
                <input
                  className="form-control mb-4"
                  placeholder="Nombre del profesional"
                  value={form.profesional}
                  onChange={(e) => setForm({ ...form, profesional: e.target.value })}
                  required
                />

                <button className="btn btn-primary px-4">
                  {form.id_aplicacion ? "Actualizar" : "Guardar"}
                </button>

                {form.id_aplicacion && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2 px-4"
                    onClick={resetForm}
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
              <strong>Listado de Aplicaciones</strong>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Niño</th>
                      <th>Vacuna</th>
                      <th>Dosis</th>
                      <th>Centro</th>
                      <th>Fecha</th>
                      <th>Profesional</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {aplicaciones.map((a) => (
                      <tr key={a.id_aplicacion}>
                        <td>{a.nino_nombre}</td>
                        <td>{a.vacuna}</td>
                        <td>{a.dosis_nombre}</td>
                        <td>{a.centro}</td>
                        <td>{a.fecha_aplicacion}</td>
                        <td>{a.profesional}</td>

                        <td className="text-center">
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => editar(a)}
                          >
                            Editar
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminar(a.id_aplicacion)}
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

export default Aplicaciones;
