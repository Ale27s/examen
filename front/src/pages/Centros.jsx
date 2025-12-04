import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Crud.css"; // 👈 activar estilo profesional

export default function Centros() {
  const [lista, setLista] = useState([]);
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");

  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/centros/");
    setLista(res.data);
  };

  const limpiarFormulario = () => {
    setNombre("");
    setDireccion("");
    setEditando(false);
    setIdEditando(null);
  };

  const guardar = async (e) => {
    e.preventDefault();

    if (!nombre || !direccion) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (editando) {
      await axios.put(
        `http://127.0.0.1:8000/api/centros/${idEditando}/`,
        { nombre, direccion }
      );
    } else {
      await axios.post("http://127.0.0.1:8000/api/centros/", { nombre, direccion });
    }

    cargar();
    limpiarFormulario();
  };

  const editar = (centro) => {
    setEditando(true);
    setIdEditando(centro.id_centro);
    setNombre(centro.nombre);
    setDireccion(centro.direccion);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const eliminar = async (id) => {
    if (window.confirm("¿Eliminar centro?")) {
      await axios.delete(`http://127.0.0.1:8000/api/centros/${id}/`);
      cargar();
    }
  };

  return (
    <div className="container-fluid p-0">

      {/* TÍTULO */}
      <h2 className="fw-bold mb-4">Centros de Salud</h2>

      <div className="row g-4">
        {/* FORMULARIO */}
        <div className="col-12 col-xl-4 col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-primary text-white">
              <strong>{editando ? "Editar Centro" : "Registrar Centro"}</strong>
            </div>

            <div className="card-body">
              <form onSubmit={guardar}>

                {/* Nombre */}
                <label className="fw-semibold">Nombre</label>
                <input
                  className="form-control mb-3"
                  placeholder="Nombre del centro"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />

                {/* Dirección */}
                <label className="fw-semibold">Dirección</label>
                <input
                  className="form-control mb-4"
                  placeholder="Dirección"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  required
                />

                <button className="btn btn-primary px-4">
                  {editando ? "Actualizar" : "Guardar"}
                </button>

                {editando && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2 px-4"
                    onClick={limpiarFormulario}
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
              <strong>Listado de Centros</strong>
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-striped table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Nombre</th>
                      <th>Dirección</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {lista.map((c) => (
                      <tr key={c.id_centro}>
                        <td>{c.nombre}</td>
                        <td>{c.direccion}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => editar(c)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminar(c.id_centro)}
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
