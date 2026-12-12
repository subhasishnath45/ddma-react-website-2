export const courses = [
  {
    id: "frontend-foundations",
    title: "Frontend Foundations with HTML, CSS, and React",
    category: "Web Development",
    instructor: "Maya Patel",
    duration: "8 weeks",
    level: "Beginner",
    price: "₹4,999",
    featured: true,
    summary:
      "Build responsive pages and your first React components with a clear, project-based path.",
    description:
      "Start from the browser basics and finish with a small multi-page React site. You will practice layout, reusable components, and routing using realistic EdTech content.",
    outcomes: [
      "Create semantic, accessible page layouts",
      "Style interfaces with a consistent visual system",
      "Build reusable React components and simple routes",
    ],
  },
  {
    id: "javascript-for-apps",
    title: "JavaScript for Interactive Web Apps",
    category: "Web Development",
    instructor: "Arjun Mehta",
    duration: "6 weeks",
    level: "Beginner",
    price: "₹4,499",
    featured: true,
    summary:
      "Learn the JavaScript you need to handle clicks, forms, lists, and everyday app logic.",
    description:
      "This course focuses on arrays, objects, events, and state-like thinking so you can make pages feel alive without extra libraries.",
    outcomes: [
      "Work confidently with arrays, objects, and functions",
      "Validate forms and update the page from user input",
      "Read and explain beginner-friendly JavaScript code",
    ],
  },
  {
    id: "data-storytelling",
    title: "Data Storytelling for Beginners",
    category: "Data Skills",
    instructor: "Priya Nair",
    duration: "5 weeks",
    level: "Beginner",
    price: "₹3,999",
    featured: true,
    summary:
      "Turn spreadsheets into clear charts and short written insights that other people can use.",
    description:
      "You will clean simple datasets, choose the right chart, and write captions that explain what changed and why it matters.",
    outcomes: [
      "Clean and summarise a small dataset",
      "Choose charts that match the question",
      "Write short, honest insights for a non-technical audience",
    ],
  },
  {
    id: "sql-essentials",
    title: "SQL Essentials for Analysts",
    category: "Data Skills",
    instructor: "Rohit Sen",
    duration: "4 weeks",
    level: "Intermediate",
    price: "₹3,499",
    featured: false,
    summary:
      "Query tables, filter results, and join datasets with practical examples from a learning platform.",
    description:
      "Practice SELECT, WHERE, GROUP BY, and JOIN using sample tables such as students, courses, and enrolments.",
    outcomes: [
      "Write readable SQL queries for common questions",
      "Join related tables without duplicating rows by accident",
      "Summarise counts and averages for simple reports",
    ],
  },
  {
    id: "ui-design-basics",
    title: "UI Design Basics for Product Teams",
    category: "Design",
    instructor: "Elena Costa",
    duration: "5 weeks",
    level: "Beginner",
    price: "₹4,299",
    featured: true,
    summary:
      "Learn spacing, type, colour, and simple wireframes so your screens feel calm and usable.",
    description:
      "This course is for developers and career-switchers who want a practical design vocabulary, not a full graphic-design degree.",
    outcomes: [
      "Use type and colour with a consistent hierarchy",
      "Sketch wireframes before writing code",
      "Spot common usability problems in student projects",
    ],
  },
  {
    id: "career-ready-portfolios",
    title: "Career-Ready Portfolios for Developers",
    category: "Career Skills",
    instructor: "Daniel Okonkwo",
    duration: "3 weeks",
    level: "Intermediate",
    price: "₹2,999",
    featured: false,
    summary:
      "Shape three projects into a portfolio that hiring managers can understand in two minutes.",
    description:
      "You will rewrite project stories, choose screenshots that show the work, and practice a short walkthrough of your process.",
    outcomes: [
      "Describe a project with problem, approach, and result",
      "Select evidence that proves you can finish work",
      "Present a two-minute demo of a student project",
    ],
  },
];

export const courseCategories = [
  "All",
  "Web Development",
  "Data Skills",
  "Design",
  "Career Skills",
];

export function getCourseById(courseId) {
  return courses.find((course) => course.id === courseId);
}

export function getFeaturedCourses() {
  return courses.filter((course) => course.featured);
}
