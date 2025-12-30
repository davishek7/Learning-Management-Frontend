import React from "react";
import Link from "next/link";

export default async function CourseDetails({ params }) {
  const { courseId } = await params;
  const res = await fetch(`http://127.0.0.1:8000/api/courses/${courseId}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  const course = await res.json();

  return (
    <section id="course-detail-page" className="page-section">
      <div className="bg-white rounded-3 shadow p-4 p-md-5">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <h1 id="detail-title" className="display-5 fw-bold text-dark">
            {course.title}
            <span>
              {course.tags_detail.map((tag) => (
                <button
                  key={tag.id}
                  className="btn btn-sm btn-link text-decoration-none"
                >
                  #{tag.name}
                </button>
              ))}
            </span>
          </h1>
          <span
            id="detail-category"
            className="badge text-bg-primary fs-6 py-1 px-2 rounded-pill"
          >
            {course.category_detail.name}
          </span>
        </div>

        <div className="mb-4">
          <p
            id="detail-description"
            className="text-secondary-emphasis fs-5 mb-3"
          >
            {course.description}
          </p>
          <p className="text-muted small">
            <i className="fa-solid fa-user"></i> Instructor: {course.owner}
          </p>
        </div>
        <h2 className="fs-3 fw-semibold text-dark mb-3 border-bottom pb-2">
          Course Contents
        </h2>

        <div className="accordion" id="accordionExample">
          {course.modules.map((module) => (
            <div key={module.id} className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse-${module.id}`}
                  aria-expanded="true"
                  aria-controls={`collapse-${module.id}`}
                >
                  {module.order}. {module.title}
                </button>
              </h2>
              <div
                id={`collapse-${module.id}`}
                className={`accordion-collapse collapse ${module.order === 1 && "show"}`}
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <ol className="list-group list-group-flush list-group-numbered mb-2">
                    {module.lessons.map((lesson) => (
                      <li
                        className="list-group-item d-flex justify-content-between align-items-start"
                        key={lesson.id}
                      >
                        <div className="ms-2 me-auto">
                          <Link className="text-decoration-none text-dark" href={`/courses/${courseId}/modules/${module.id}/lessons/${lesson.id}`}>{lesson.title}</Link>
                        </div>
                        <span className="badge text-bg-secondary rounded-pill">
                          <i className="fa-solid fa-lock"></i>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <Link
                        href={`/courses/${courseId}/modules/${module.id}/quiz/${module.quiz?.id}`}
                        className="text-decoration-none text-dark"
                      >
                        {module.quiz?.title}
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          id="enroll-button"
          className="btn btn-primary w-100 fw-bold py-3 fs-5 rounded-3 shadow transition-all mt-3"
        >
          Enroll Now
        </button>
      </div>
    </section>
  );
}
