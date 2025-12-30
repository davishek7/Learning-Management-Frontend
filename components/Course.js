import Link from "next/link";
import Image from "next/image";

function Course({ course }) {
  return (
    <div className="col-md-4">
      <div className="course-card card h-100 rounded-3 shadow-sm overflow-hidden border border-light">
        <Image
          src={course.thumbnail}
          className="card-img-top"
          alt={course.title}
          height={200}
          width={200}
        />
        <div className="card-body p-4">
          <span className="badge text-bg-primary text-uppercase">
            {course.category_detail.name}
          </span>
          <h3 className="card-title fs-5 fw-bold text-dark mt-2 mb-2">
            {course.title}
          </h3>
          <p className="card-text text-muted small mb-5">
            {course.description.substring(0, 50)}...
          </p>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className="text-muted small d-flex align-items-center">
              <i className="fa-solid fa-star text-warning"></i>&nbsp;4.5/5
            </span>
            <Link
              href={`/courses/${course.id}`}
              className="view-detail-btn btn btn-sm btn-primary transition-all rounded-2"
            >
              View Course
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Course;
