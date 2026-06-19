import { Badge, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { useInscriptionsStore } from "../store/inscripcionesStore";

function BarraNavegacion() {
  const inscriptionsCount = useInscriptionsStore((state) => state.inscriptions.length);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          Academia React
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/" end>
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/cursos">
              Cursos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/inscripciones" className="d-flex align-items-center gap-2">
              Mis inscripciones
              <Badge bg="primary" pill>
                {inscriptionsCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BarraNavegacion;
