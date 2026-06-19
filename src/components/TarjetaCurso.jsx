import { Badge, Button, Card, ProgressBar, Stack } from "react-bootstrap";

function TarjetaCurso({ course, isEnrolled, onEnroll }) {
  return (
    <Card className="h-100 border-0 shadow-sm course-card">
      <Card.Body className="d-flex flex-column gap-3">
        <Stack direction="horizontal" className="justify-content-between flex-wrap gap-2">
          <Badge bg="secondary">{course.category}</Badge>
          <Badge bg="info">{course.level}</Badge>
        </Stack>

        <div>
          <Card.Title>{course.title}</Card.Title>
          <Card.Text className="text-muted mb-0">{course.description}</Card.Text>
        </div>

        <div className="mt-auto">
          <div className="d-flex justify-content-between small text-muted mb-2">
            <span>Cupos estimados</span>
            <span>{course.seats}%</span>
          </div>
          <ProgressBar now={course.seats} />
        </div>

        <div className="d-flex justify-content-between align-items-center gap-3">
          <div>
            <p className="text-muted small mb-1">Precio</p>
            <strong>${course.price.toLocaleString("es-AR")}</strong>
          </div>

          <Button variant={isEnrolled ? "outline-secondary" : "primary"} disabled={isEnrolled} onClick={() => onEnroll(course.id)}>
            {isEnrolled ? "Ya inscripto" : "Inscribirme"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TarjetaCurso;
