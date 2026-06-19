import { Alert, Button, Card, Stack } from "react-bootstrap";
import ResumenInscripciones from "../components/ResumenInscripciones";
import { useInscriptionsStore } from "../store/inscripcionesStore";

function PaginaInscripciones() {
  const inscriptions = useInscriptionsStore((state) => state.inscriptions);
  const removeInscription = useInscriptionsStore((state) => state.removeInscription);
  const clearInscriptions = useInscriptionsStore((state) => state.clearInscriptions);
  const totalPrice = inscriptions.reduce((total, course) => total + course.price, 0);

  return (
    <div className="d-flex flex-column gap-4">
      <section className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
        <div>
          <p className="eyebrow mb-2">Seleccion actual</p>
          <h1 className="display-6 mb-2">Mis inscripciones</h1>
          <p className="text-muted mb-0">
            Revisa tu lista, quita cursos individuales o vacia toda la seleccion.
          </p>
        </div>

        <Button variant="outline-danger" onClick={clearInscriptions} disabled={inscriptions.length === 0}>
          Vaciar lista
        </Button>
      </section>

      <ResumenInscripciones inscriptionsCount={inscriptions.length} totalPrice={totalPrice} />

      {inscriptions.length === 0 ? (
        <Alert variant="info" className="mb-0">
          Todavia no agregaste cursos a tu lista.
        </Alert>
      ) : (
        <Stack gap={3}>
          {inscriptions.map((course) => (
            <Card className="border-0 shadow-sm" key={course.id}>
              <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div>
                  <h2 className="h5 mb-1">{course.title}</h2>
                  <p className="text-muted mb-1">
                    {course.category} · {course.level}
                  </p>
                  <strong>${course.price.toLocaleString("es-AR")}</strong>
                </div>

                <Button variant="outline-danger" onClick={() => removeInscription(course.id)}>
                  Quitar curso
                </Button>
              </Card.Body>
            </Card>
          ))}
        </Stack>
      )}
    </div>
  );
}

export default PaginaInscripciones;
