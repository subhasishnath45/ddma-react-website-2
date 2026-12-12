import { Container } from "react-bootstrap";

function PageHeader({ title, intro }) {
  return (
    <section className="bg-white border-b border-slate-200 py-10">
      <Container>
        <h1 className="font-heading text-3xl font-semibold text-brand-navy md:text-4xl">
          {title}
        </h1>
        {intro ? <p className="mb-0 mt-3 max-w-2xl text-slate-600">{intro}</p> : null}
      </Container>
    </section>
  );
}

export default PageHeader;
