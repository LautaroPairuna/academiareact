import { Button, Card, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import ResumenInscripciones from "../components/ResumenInscripciones";
import { useInscriptionsStore } from "../store/inscripcionesStore";

function PaginaInicio() {
  const inscriptions = useInscriptionsStore((state) => state.inscriptions);
  const totalPrice = inscriptions.reduce((total, course) => total + course.price, 0);
  const requirements = [
    "Navegacion con React Router",
    "Estado global con Zustand",
    "Interfaz con React Bootstrap",
    "Rutas de Inicio, Cursos y Mis inscripciones",
  ];
  const improvements = [
    "Persistencia de inscripciones",
    "Busqueda por nombre o descripcion",
    "Filtros por categoria y nivel",
    "Bloqueo de cursos duplicados",
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <Row className="g-3">
        <Col lg={8}>
          <section className="hero-panel hero-panel--activity h-100">
            <div className="d-flex flex-column gap-4">
              <div>
                <p className="eyebrow mb-2">Actividad practica integradora</p>
                <h1 className="display-5 mb-3">Academia React</h1>
                <p className="lead mb-0">
                  Proyecto enfocado en practicar navegacion, estado global y organizacion de la app
                  sobre un flujo simple de cursos e inscripciones.
                </p>
              </div>

              <div className="hero-grid">
                <div className="hero-block">
                  <span className="hero-block__title">Objetivo</span>
                  <p>
                    Construir una SPA con rutas claras, listado de cursos y una lista de
                    inscripciones manejada desde un store global.
                  </p>
                </div>

                <div className="hero-block">
                  <span className="hero-block__title">Rutas requeridas</span>
                  <p>Inicio, Cursos y Mis inscripciones.</p>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <Button as={Link} to="/cursos" variant="primary">
                  Explorar cursos
                </Button>
                <Button as={Link} to="/inscripciones" variant="outline-dark">
                  Revisar inscripciones
                </Button>
              </div>
            </div>
          </section>
        </Col>

        <Col lg={4}>
          <Card className="h-100 border-0 shadow-sm panel-lateral">
            <Card.Body>
              <p className="eyebrow mb-3">Estado actual</p>
              <h2 className="h4 mb-3">Resumen rapido</h2>
              <ResumenInscripciones
                inscriptionsCount={inscriptions.length}
                totalPrice={totalPrice}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="g-3">
        <Col lg={6}>
          <Card className="h-100 border-0 shadow-sm info-panel">
            <Card.Body>
              <p className="eyebrow mb-3">Consigna</p>
              <h2 className="h4 mb-3">Puntos cubiertos</h2>
              <ul className="feature-list mb-0">
                {requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="h-100 border-0 shadow-sm info-panel">
            <Card.Body>
              <p className="eyebrow mb-3">Mejoras</p>
              <h2 className="h4 mb-3">Extras agregados</h2>
              <ul className="feature-list mb-0">
                {improvements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default PaginaInicio;
