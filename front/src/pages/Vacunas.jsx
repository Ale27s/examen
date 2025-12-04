import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/Crud.css"; // 👈 activar estilo profesional

function Vacunas() {
  const [vacunas, setVacunas] = useState([]);

  const [form, setForm] = useState({
    id_vacuna: null,
    nombre: "",
    descripcion: "",
    enfermedad_previene: "",
  });

  const cargar = async () => {
    const res = await api.get("vacunas/");
    setVacunas(res.data);
  };

  useEffect(() => {
    cargar();
  }, []);

  const guardar = async (e) => {
    e.preventDefault();

    if (form.id_vacuna) {
      await api.put(`vacunas/${form.id_vacuna}/`, form);
    } else {
      await api.post("vacunas/", form);
    }

    setForm({
      id_vacuna: null,
      nombre: "",
      descripcion: "",
      enfermedad_previene: "",
    });

    cargar();
  };

  const editar = (v) => {
    setForm(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar vacuna?")) return;
    await api.delete(`vacunas/${id}/`);
    cargar();
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Vacunas</h2>

      <div className="row g-4">
        {/* FORMULARIO */}
        <div className="col-12 col-xl-4 col-lg-5">
          <div className="card shadow-sm h-100 border-0">
            <div className="card-header bg-primary text-white">
              <strong>{form.id_vacuna ? "Editar Vacuna" : "Registrar Vacuna"}</strong>
            </div>

            <div className="card-body">

              <form onSubmit={guardar}>

                {/* Nombre */}
                <label className="fw-semibold">Nombre</label>
                <input
                  className="form-control mb-3"
                  placeholder="Nombre de la vacuna"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                />

                {/* Descripción */}
                <label className="fw-semibold">Descripción</label>
                <input
                  className="form-control mb-3"
                  placeholder="Descripción"
                  value={form.descripcion}
                  onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                  required
                />

                {/* Previene */}
                <label className="fw-semibold">Enfermedad que previene</label>
                <input
                  className="form-control mb-4"
                  placeholder="Ej: Sarampión"
                  value={form.enfermedad_previene}
                  onChange={(e) =>
                    setForm({ ...form, enfermedad_previene: e.target.value })
                  }
                  required
                />

                <button className="btn btn-primary px-4">
                  {form.id_vacuna ? "Actualizar" : "Guardar"}
                </button>

                {form.id_vacuna && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2 px-4"
                    onClick={() =>
                      setForm({
                        id_vacuna: null,
                        nombre: "",
                        descripcion: "",
                        enfermedad_previene: "",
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
              <strong>Listado de Vacunas Registradas</strong>
            </div>

            <div className="card-body p-0">

              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Nombre</th>
                      <th>Descripción</th>
                      <th>Previene</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {vacunas.map((v) => (
                      <tr key={v.id_vacuna}>
                        <td>{v.nombre}</td>
                        <td>{v.descripcion}</td>
                        <td>{v.enfermedad_previene}</td>

                        <td className="text-center">
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => editar(v)}
                          >
                            Editar
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminar(v.id_vacuna)}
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

export default Vacunas;
