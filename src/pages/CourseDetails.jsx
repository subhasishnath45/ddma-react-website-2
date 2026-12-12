import { Link, useParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faLayerGroup, faUser } from "@fortawesome/free-solid-svg-icons";
import { getCourseById } from "../data/courses";

function CourseDetails() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);

  if (!course) {
    return (
      <Container className="py-16">
        <h1 className="font-heading text-3xl font-semibold">Course not found</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          We could not find a course with the id “{courseId}”. It may have been
          typed incorrectly.
        </p>
        <Link
          to="/courses"
          className="mt-4 inline-block rounded-md bg-brand-teal px-4 py-2 font-medium text-white no-underline"
        >
          Back to the course list
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12">
      <p className="mb-2 text-sm">
        <Link to="/courses" className="text-brand-teal no-underline hover:underline">
          Back to courses
        </Link>
      </p>
      <Row className="g-5">
        <Col lg={8}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-teal">
            {course.category}
          </p>
          <h1 className="font-heading text-3xl font-semibold md:text-4xl">{course.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{course.description}</p>
          <h2 className="mt-8 font-heading text-xl font-semibold">What you will practise</h2>
          <ul className="mt-3 text-slate-600">
            {course.outcomes.map((outcome) => (
              <li key={outcome} className="mb-2">
                {outcome}
              </li>
            ))}
          </ul>
        </Col>
        <Col lg={4}>
          <aside className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="mb-3 text-sm text-slate-600">
              <FontAwesomeIcon icon={faUser} className="me-2 text-brand-teal" aria-hidden="true" />
              Instructor: {course.instructor}
            </p>
            <p className="mb-3 text-sm text-slate-600">
              <FontAwesomeIcon icon={faClock} className="me-2 text-brand-teal" aria-hidden="true" />
              Duration: {course.duration}
            </p>
            <p className="mb-4 text-sm text-slate-600">
              <FontAwesomeIcon icon={faLayerGroup} className="me-2 text-brand-teal" aria-hidden="true" />
              Level: {course.level}
            </p>
            <p className="font-heading text-2xl font-semibold text-brand-navy">{course.price}</p>
            <Link
              to="/contact"
              className="mt-3 inline-block w-full rounded-md bg-brand-teal px-4 py-3 text-center font-medium text-white no-underline hover:bg-teal-800"
            >
              Ask about this course
            </Link>
          </aside>
        </Col>
      </Row>
    </Container>
  );
}

export default CourseDetails;
