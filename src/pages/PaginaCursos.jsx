import { useMemo, useState } from "react";
import { Alert, Col, Row } from "react-bootstrap";
import FiltrosCursos from "../components/FiltrosCursos";
import TarjetaCurso from "../components/TarjetaCurso";
import { useInscriptionsStore } from "../store/inscripcionesStore";

function PaginaCursos() {
  const courses = useInscriptionsStore((state) => state.courses);
  const inscriptions = useInscriptionsStore((state) => state.inscriptions);
  const addInscription = useInscriptionsStore((state) => state.addInscription);

  const [searchValue, setSearchValue] = useState("");
  const [categoryValue, setCategoryValue] = useState("Todas");
  const [levelValue, setLevelValue] = useState("Todos");

  const categories = useMemo(
    () => [...new Set(courses.map((course) => course.category))],
    [courses],
  );
  const levels = useMemo(() => [...new Set(courses.map((course) => course.level))], [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchValue.toLowerCase()) ||
        course.description.toLowerCase().includes(searchValue.toLowerCase());
      const matchesCategory = categoryValue === "Todas" || course.category === categoryValue;
      const matchesLevel = levelValue === "Todos" || course.level === levelValue;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [courses, searchValue, categoryValue, levelValue]);

  const enrolledCourseIds = new Set(inscriptions.map((course) => course.id));

  return (
    <div className="d-flex flex-column gap-4">
      <section>
        <p className="eyebrow mb-2">Catalogo</p>
        <h1 className="display-6 mb-2">Cursos disponibles</h1>
        <p className="text-muted mb-0">
          Filtra por categoria o nivel y agrega cursos a tu lista sin duplicarlos.
        </p>
      </section>

      <FiltrosCursos
        searchValue={searchValue}
        categoryValue={categoryValue}
        levelValue={levelValue}
        categories={categories}
        levels={levels}
        onSearchChange={setSearchValue}
        onCategoryChange={setCategoryValue}
        onLevelChange={setLevelValue}
      />

      {filteredCourses.length === 0 ? (
        <Alert variant="secondary" className="mb-0">
          No hay cursos que coincidan con los filtros actuales.
        </Alert>
      ) : (
        <Row className="g-4">
          {filteredCourses.map((course) => (
            <Col md={6} xl={4} key={course.id}>
              <TarjetaCurso
                course={course}
                isEnrolled={enrolledCourseIds.has(course.id)}
                onEnroll={addInscription}
              />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default PaginaCursos;
