import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
    <footer className="mt-auto bg-brand-navy text-slate-200">
      <Container className="py-10">
        <Row className="g-4">
          <Col md={5}>
            <p className="mb-2 flex items-center gap-2 font-heading text-lg font-semibold text-white">
              <FontAwesomeIcon icon={faGraduationCap} aria-hidden="true" />
              LuminaLearn
            </p>
            <p className="mb-0 max-w-md text-sm text-slate-300">
              Practical courses, patient mentors, and projects you can show in a
              portfolio. Built as a sample EdTech site for learning React.
            </p>
          </Col>
          <Col md={3}>
            <p className="mb-2 font-heading font-semibold text-white">Explore</p>
            <ul className="m-0 list-none p-0 text-sm">
              <li className="mb-2">
                <Link to="/courses" className="text-slate-300 no-underline hover:text-white">
                  Browse courses
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-slate-300 no-underline hover:text-white">
                  About LuminaLearn
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 no-underline hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </Col>
          <Col md={4}>
            <p className="mb-2 font-heading font-semibold text-white">Visit</p>
            <p className="mb-1 text-sm">42 Learning Lane, Bengaluru 560001</p>
            <p className="mb-1 text-sm">
              <a className="text-slate-300 no-underline hover:text-white" href="mailto:hello@luminalearn.example">
                hello@luminalearn.example
              </a>
            </p>
            <p className="mb-0 text-sm">
              <a className="text-slate-300 no-underline hover:text-white" href="tel:+919876543210">
                +91 98765 43210
              </a>
            </p>
          </Col>
        </Row>
        <p className="mb-0 mt-8 border-t border-white/10 pt-4 text-xs text-slate-400">
          © {new Date().getFullYear()} LuminaLearn. Sample content for a teaching project.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
