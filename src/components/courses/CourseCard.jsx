import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faUser } from "@fortawesome/free-solid-svg-icons";

function CourseCard({ course }) {
  return (
    <article className="h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-teal">
        {course.category}
      </p>
      <h3 className="font-heading text-lg font-semibold text-brand-navy">
        {course.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600">{course.summary}</p>
      <p className="mt-3 mb-1 text-sm text-slate-500">
        <FontAwesomeIcon icon={faUser} className="me-2" aria-hidden="true" />
        {course.instructor}
      </p>
      <p className="mb-4 text-sm text-slate-500">
        <FontAwesomeIcon icon={faClock} className="me-2" aria-hidden="true" />
        {course.duration} · {course.level}
      </p>
      <div className="flex items-center justify-between">
        <span className="font-heading font-semibold text-brand-navy">{course.price}</span>
        <Link
          to={`/courses/${course.id}`}
          className="rounded-md bg-brand-teal px-3 py-2 text-sm font-medium text-white no-underline hover:bg-teal-800"
        >
          View course details
        </Link>
      </div>
    </article>
  );
}

export default CourseCard;
