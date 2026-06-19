import { Col, Form, Row } from "react-bootstrap";

function FiltrosCursos({
  searchValue,
  categoryValue,
  levelValue,
  categories,
  levels,
  onSearchChange,
  onCategoryChange,
  onLevelChange,
}) {
  return (
    <div className="filter-panel mb-4">
      <Row className="g-3">
        <Col md={6}>
          <Form.Group controlId="course-search">
            <Form.Label>Buscar curso</Form.Label>
            <Form.Control
              type="search"
              placeholder="Ej: React, SQL, testing..."
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group controlId="course-category">
            <Form.Label>Categoria</Form.Label>
            <Form.Select value={categoryValue} onChange={(event) => onCategoryChange(event.target.value)}>
              <option value="Todas">Todas</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group controlId="course-level">
            <Form.Label>Nivel</Form.Label>
            <Form.Select value={levelValue} onChange={(event) => onLevelChange(event.target.value)}>
              <option value="Todos">Todos</option>
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}

export default FiltrosCursos;
