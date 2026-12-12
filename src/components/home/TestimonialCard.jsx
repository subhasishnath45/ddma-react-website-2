function TestimonialCard({ testimonial }) {
  return (
    <blockquote className="h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-slate-600">“{testimonial.quote}”</p>
      <footer className="mt-4">
        <cite className="not-italic">
          <span className="block font-heading font-semibold text-brand-navy">
            {testimonial.name}
          </span>
          <span className="text-sm text-slate-500">{testimonial.role}</span>
        </cite>
      </footer>
    </blockquote>
  );
}

export default TestimonialCard;
