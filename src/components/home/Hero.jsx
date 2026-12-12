import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Hero() {
  return (
    <section className="hero-panel py-16 text-white">
      <Container className="relative z-10">
        <Row className="align-items-center">
          <Col lg={7}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-amber">
              Learn with a clear path
            </p>
            <h1 className="font-heading text-4xl font-semibold text-white md:text-5xl">
              Practical courses for people who want to build, not just watch.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-200">
              LuminaLearn helps beginners learn web, data, and career skills
              through short lessons, mentor feedback, and projects you can show.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/courses"
                className="rounded-md bg-brand-amber px-4 py-3 font-medium text-brand-navy no-underline hover:bg-amber-400"
              >
                Browse courses
                <FontAwesomeIcon icon={faArrowRight} className="ms-2" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="rounded-md border border-white/40 px-4 py-3 font-medium text-white no-underline hover:bg-white/10"
              >
                Meet the team
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
