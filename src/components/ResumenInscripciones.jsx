import { Card, Col, Row } from "react-bootstrap";

function ResumenInscripciones({ inscriptionsCount, totalPrice }) {
  return (
    <Row className="g-3">
      <Col md={6}>
        <Card className="border-0 shadow-sm summary-card">
          <Card.Body>
            <p className="text-muted small mb-2">Cursos seleccionados</p>
            <h3 className="mb-0">{inscriptionsCount}</h3>
          </Card.Body>
        </Card>
      </Col>

      <Col md={6}>
        <Card className="border-0 shadow-sm summary-card">
          <Card.Body>
            <p className="text-muted small mb-2">Total a pagar</p>
            <h3 className="mb-0">${totalPrice.toLocaleString("es-AR")}</h3>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default ResumenInscripciones;
