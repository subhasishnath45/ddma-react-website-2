import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "../components/common/PageHeader";
import { teamMembers } from "../data/team";

const stats = [
  { id: "learners", value: "12,000+", label: "Learners in sample stories" },
  { id: "courses", value: "6", label: "Starter courses in this demo" },
  { id: "mentors", value: "18", label: "Mentors across web, data, and careers" },
];

function About() {
  return (
    <div>
      <PageHeader
        title="About LuminaLearn"
        intro="A fictional EdTech studio that helps beginners learn practical skills without drowning in jargon."
      />
      <Container className="py-12">
        <Row className="g-5 align-items-start">
          <Col lg={7}>
            <h2 className="font-heading text-2xl font-semibold">Our mission</h2>
            <p className="mt-3 text-slate-600">
              LuminaLearn exists to make career-ready learning feel calm and
              specific. We design courses around small weekly projects, honest
              feedback, and examples that look like work you might actually do.
            </p>
            <p className="text-slate-600">
              This website is a teaching project. The company, courses, and
              people are sample content so students can practise React, routing,
              and layout.
            </p>
          </Col>
          <Col lg={5}>
            <div className="rounded-xl bg-white p-5 border border-slate-200">
              <h2 className="font-heading text-xl font-semibold">At a glance</h2>
              <ul className="mt-4 mb-0 list-none p-0">
                {stats.map((stat) => (
                  <li key={stat.id} className="mb-4 last:mb-0">
                    <p className="mb-0 font-heading text-2xl font-semibold text-brand-teal">
                      {stat.value}
                    </p>
                    <p className="mb-0 text-sm text-slate-600">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>

        <h2 className="mt-12 font-heading text-2xl font-semibold">Team highlights</h2>
        <Row className="g-4 mt-1">
          {teamMembers.map((member) => (
            <Col key={member.id} md={4}>
              <article className="h-full rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-heading text-lg font-semibold">{member.name}</h3>
                <p className="mb-2 text-sm font-medium text-brand-teal">{member.role}</p>
                <p className="mb-0 text-slate-600">{member.bio}</p>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default About;
