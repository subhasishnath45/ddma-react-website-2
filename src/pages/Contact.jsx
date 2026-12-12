import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "../components/common/PageHeader";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please enter a message.";
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitted(true);
      setForm(initialForm);
    } else {
      setIsSubmitted(false);
    }
  }

  return (
    <div className="contact-page">
      <PageHeader
        title="Contact"
        intro="This form is a front-end demonstration. It does not send an email or save your message on a server."
      />
      <Container className="py-12">
        <Row className="g-5">
          <Col lg={5}>
            <h2 className="font-heading text-xl font-semibold">Talk to the sample team</h2>
            <p className="mt-3 text-slate-600">
              Use these details in student demos, or fill in the form to practise
              controlled inputs and validation.
            </p>
            <p className="mb-1 text-slate-600">42 Learning Lane, Bengaluru 560001</p>
            <p className="mb-1">
              <a href="mailto:hello@luminalearn.example" className="text-brand-teal no-underline">
                hello@luminalearn.example
              </a>
            </p>
            <p className="mb-0">
              <a href="tel:+919876543210" className="text-brand-teal no-underline">
                +91 98765 43210
              </a>
            </p>
          </Col>
          <Col lg={7}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="contact-form-card rounded-xl border border-slate-200 bg-white p-5"
            >
              {isSubmitted ? (
                <p className="rounded-md bg-teal-50 p-3 text-sm text-brand-teal" role="status">
                  Thanks. This is a local success message only. No message was sent.
                </p>
              ) : null}

              <div className="mb-4">
                <label htmlFor="name" className="mb-2 block font-medium text-brand-navy">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-200 px-3 py-2"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-2 mb-0 text-sm text-red-600">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="mb-2 block font-medium text-brand-navy">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-200 px-3 py-2"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-2 mb-0 text-sm text-red-600">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="mb-2 block font-medium text-brand-navy">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-md border border-slate-200 px-3 py-2"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message ? (
                  <p id="message-error" className="mt-2 mb-0 text-sm text-red-600">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className="rounded-md bg-brand-teal px-4 py-3 font-medium text-white hover:bg-teal-800"
              >
                Send demonstration message
              </button>
            </form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;
