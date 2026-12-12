import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

function NotFound() {
  return (
    <Container className="py-16 text-center">
      <p className="mb-2 font-heading text-sm font-semibold uppercase tracking-wide text-brand-amber">
        404
      </p>
      <h1 className="font-heading text-3xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-3 max-w-md text-slate-600">
        That address is not part of this site. Head back to the homepage to keep browsing.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-md bg-brand-teal px-4 py-3 font-medium text-white no-underline"
      >
        Back to Home
      </Link>
    </Container>
  );
}

export default NotFound;
