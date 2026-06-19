import { Container } from "react-bootstrap";
import { Navigate, Route, Routes } from "react-router-dom";
import BarraNavegacion from "./components/BarraNavegacion";
import PaginaCursos from "./pages/PaginaCursos";
import PaginaInicio from "./pages/PaginaInicio";
import PaginaInscripciones from "./pages/PaginaInscripciones";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <BarraNavegacion />
      <main className="py-4 py-lg-5">
        <Container>
          <Routes>
            <Route path="/" element={<PaginaInicio />} />
            <Route path="/cursos" element={<PaginaCursos />} />
            <Route path="/inscripciones" element={<PaginaInscripciones />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </main>
    </div>
  );
}

export default App;
