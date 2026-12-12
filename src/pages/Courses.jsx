import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import PageHeader from "../components/common/PageHeader";
import CourseCard from "../components/courses/CourseCard";
import { courseCategories, courses } from "../data/courses";

function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      course.title.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query) ||
      course.summary.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <PageHeader
        title="Courses"
        intro="Filter by category or search by title, instructor, or topic. All content is sample data stored in the project."
      />
      <Container className="py-10">
        <div className="mb-6">
          <label htmlFor="course-search" className="mb-2 block font-medium text-brand-navy">
            Search courses
          </label>
          <input
            id="course-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Try React, SQL, or Maya Patel"
            className="w-full max-w-lg rounded-md border border-slate-200 px-3 py-2"
          />
        </div>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Course categories">
          {courseCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md border px-3 py-2 text-sm ${
                  isActive
                    ? "border-brand-teal bg-brand-teal text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-teal"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredCourses.length === 0 ? (
          <p className="text-slate-600">No courses match that search. Try another keyword or category.</p>
        ) : (
          <Row className="g-4">
            {filteredCourses.map((course) => (
              <Col key={course.id} md={6} lg={4}>
                <CourseCard course={course} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}

export default Courses;
