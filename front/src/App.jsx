import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";

// Páginas
import Vacunas from "./pages/Vacunas";
import Ninos from "./pages/Ninos";
import Aplicaciones from "./pages/Aplicaciones";
import Responsables from "./pages/Responsables";
import Dosis from "./pages/Dosis";
import Centros from "./pages/Centros";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* TODAS LAS PÁGINAS VAN DENTRO DEL LAYOUT */}
        <Route path="/" element={<AdminLayout />}>

          <Route path="/dosis" element={<Dosis />} />
          <Route path="/centros" element={<Centros />} />
          <Route path="/responsables" element={<Responsables />} />
          <Route path="/vacunas" element={<Vacunas />} />
          <Route path="/ninos" element={<Ninos />} />
          <Route path="/aplicaciones" element={<Aplicaciones />} />

          {/* Ruta inicio por defecto */}
          <Route index element={<Vacunas />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
