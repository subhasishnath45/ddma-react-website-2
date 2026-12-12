import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComments,
  faLayerGroup,
  faBriefcase,
} from "@fortawesome/free-solid-svg-icons";
import Hero from "../components/home/Hero";
import HomeCarousel from "../components/home/HomeCarousel";
import TestimonialCard from "../components/home/TestimonialCard";
import CourseCard from "../components/courses/CourseCard";
import { getFeaturedCourses } from "../data/courses";
import { testimonials } from "../data/testimonials";

const benefits = [
  {
    id: "projects",
    icon: faLayerGroup,
    title: "Project-first lessons",
    text: "You practise with pages, queries, and case studies instead of long theory dumps.",
  },
  {
    id: "feedback",
    icon: faComments,
    title: "Human feedback",
    text: "Mentors point out what to fix next so you do not get stuck repeating the same mistake.",
  },
  {
    id: "career",
    icon: faBriefcase,
    title: "Career-ready artefacts",
    text: "Courses end with something you can put in a portfolio or talk about in an interview.",
  },
];

function Home() {
  const featuredCourses = getFeaturedCourses();

  return (
    <div className="home-page">
      <Hero />
      <HomeCarousel />

      <section className="py-12" aria-labelledby="featured-courses-heading">
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="featured-courses-heading" className="font-heading text-2xl font-semibold">
                Featured courses
              </h2>
              <p className="mb-0 text-slate-600">A few starting points that students choose most often.</p>
            </div>
            <Link to="/courses" className="font-medium text-brand-teal no-underline hover:underline">
              See all courses
            </Link>
          </div>
          <Row className="g-4">
            {featuredCourses.map((course) => (
              <Col key={course.id} md={6} lg={3}>
                <CourseCard course={course} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="bg-white py-12" aria-labelledby="benefits-heading">
        <Container>
          <h2 id="benefits-heading" className="mb-6 font-heading text-2xl font-semibold">
            Why learners stay with LuminaLearn
          </h2>
          <Row className="g-4">
            {benefits.map((benefit) => (
              <Col key={benefit.id} md={4}>
                <div className="h-full rounded-xl border border-slate-200 p-5">
                  <FontAwesomeIcon icon={benefit.icon} className="mb-3 text-brand-teal" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-semibold">{benefit.title}</h3>
                  <p className="mb-0 text-slate-600">{benefit.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-12" aria-labelledby="testimonials-heading">
        <Container>
          <h2 id="testimonials-heading" className="mb-6 font-heading text-2xl font-semibold">
            What students say
          </h2>
          <Row className="g-4">
            {testimonials.map((testimonial) => (
              <Col key={testimonial.id} md={4}>
                <TestimonialCard testimonial={testimonial} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="bg-brand-navy py-12 text-white" aria-labelledby="home-cta-heading">
        <Container className="text-center">
          <h2 id="home-cta-heading" className="font-heading text-3xl font-semibold text-white">
            Ready to start a course this week?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-200">
            Choose a path, follow the weekly projects, and keep a record of what you built.
          </p>
          <Link
            to="/courses"
            className="mt-4 inline-block rounded-md bg-brand-teal px-4 py-3 font-medium text-white no-underline hover:bg-teal-800"
          >
            Explore the course list
          </Link>
        </Container>
      </section>
    </div>
  );
}

export default Home;
