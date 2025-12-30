import Course from "@/components/Course";
import Link from "next/link";

export default async function Home() {
  const res = await fetch("http://127.0.0.1:8000/api/courses/featured/", {
    headers: {
      "Content-Type": "application/json",},
  });
  const featuredCourses = await res.json();

  return (
    <section id="home-page" className="page-section active">
      <header className="text-center py-5 bg-white rounded-3 shadow mb-5">
        <h1 className="display-3 fw-bolder text-dark mb-3">
          Learn the Future, Today.
        </h1>
        <p
          className="fs-5 text-muted mx-auto mb-4"
          style={{ maxWidth: "700px" }}
        >
          Master in-demand skills with expert-led courses, flexible learning,
          and real-world projects.
        </p>
        <div className="d-flex justify-content-center">
          <Link
            href="/courses"
            className="nav-link btn btn-success btn-lg fw-semibold px-5 rounded-3 transition-all shadow"
          >
            Explore Courses
          </Link>
        </div>
      </header>

      <h2 className="fs-2 fw-bold text-dark mb-4">Featured Courses</h2>
      <div id="featured-courses" className="row g-4">
        {featuredCourses.map((course) => <Course key={course.id} course={course}/>)}
      </div>
    </section>
  );
}
