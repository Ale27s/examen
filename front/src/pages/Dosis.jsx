import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Crud.css"; // 👈 activar estilo profesional

export default function Dosis() {
  const [lista, setLista] = useState([]);
  const [vacunas, setVacunas] = useState([]);

  const [vacuna, setVacuna] = useState("");
  const [orden_dosis, setOrdenDosis] = useState("");
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const d = await axios.get("http://127.0.0.1:8000/api/dosis/");
    const v = await axios.get("http://127.0.0.1:8000/api/vacunas/");
    setLista(d.data);
    setVacunas(v.data);
  };

  const limpiar = () => {
    setVacuna("");
    setOrdenDosis("");
    setNombre("");
    setEdad("");
    setEditando(false);
    setIdEditando(null);
  };

  const guardar = async (e) => {
    e.preventDefault();

    if (!vacuna || !orden_dosis || !nombre) {
      alert("Vacuna, número de dosis y nombre son obligatorios");
      return;
    }

    const datos = {
      vacuna,
      orden_dosis,
      nombre,
      edad_recomendada_meses: edad || null,
    };

    if (editando) {
      await axios.put(
        `http://127.0.0.1:8000/api/dosis/${idEditando}/`,
        datos
      );
    } else {
      await axios.post("http://127.0.0.1:8000/api/dosis/", datos);
    }

    cargarDatos();
    limpiar();
  };

  const editar = (d) => {
    setEditando(true);
    setIdEditando(d.id_dosis);
    setVacuna(d.vacuna);
    setOrdenDosis(d.orden_dosis);
    setNombre(d.nombre);
    setEdad(d.edad_recomendada_meses || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar dosis?")) {
      await axios.delete(`http://127.0.0.1:8000/api/dosis/${id}/`);
      cargarDatos();
    }
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Dosis</h2>

      <div className="row g-4">
        {/* FORMULARIO */}
        <div className="col-12 col-xl-4 col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-primary text-white">
              <strong>{editando ? "Editar Dosis" : "Registrar Nueva Dosis"}</strong>
            </div>

            <div className="card-body">
              <form onSubmit={guardar}>

                {/* Vacuna */}
                <label className="fw-semibold">Vacuna</label>
                <select
                  className="form-control mb-3"
                  value={vacuna}
                  onChange={(e) => setVacuna(e.target.value)}
                  required
                >
                  <option value="">Seleccionar vacuna</option>
                  {vacunas.map((v) => (
                    <option key={v.id_vacuna} value={v.id_vacuna}>
                      {v.nombre}
                    </option>
                  ))}
                </select>

                {/* Orden de dosis */}
                <label className="fw-semibold">Número de dosis (orden)</label>
                <input
                  className="form-control mb-3"
                  placeholder="Ej: 1, 2, 3…"
                  value={orden_dosis}
                  onChange={(e) => setOrdenDosis(e.target.value)}
                  required
                />

                {/* Nombre de la dosis */}
                <label className="fw-semibold">Nombre de la dosis</label>
                <input
                  className="form-control mb-3"
                  placeholder="Ej: Primera dosis"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />

                {/* Edad recomendada */}
                <label className="fw-semibold">Edad recomendada (meses)</label>
                <input
                  className="form-control mb-4"
                  placeholder="Ej: 12"
                  value={edad}
                  onChange={(e) => setEdad(e.target.value)}
                />

                <button className="btn btn-primary px-4">
                  {editando ? "Actualizar" : "Guardar"}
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
        </div>

        {/* TABLA */}
        <div className="col-12 col-xl-8 col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-dark text-white">
              <strong>Listado de Dosis</strong>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Vacuna</th>
                      <th>N°</th>
                      <th>Nombre</th>
                      <th>Edad Recomendada (meses)</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {lista.map((d) => (
                      <tr key={d.id_dosis}>
                        <td>{d.vacuna_nombre}</td>
                        <td>{d.orden_dosis}</td>
                        <td>{d.nombre}</td>
                        <td>{d.edad_recomendada_meses || "-"}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => editar(d)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminar(d.id_dosis)}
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
