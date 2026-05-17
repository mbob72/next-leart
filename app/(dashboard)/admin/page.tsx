import { getPublishedCourses } from "@/lib/courses";

export default function CorsesList() {
  return (
    <div>
      <ul>
        {getPublishedCourses().map((course) => (
          <div ref={couse.id}>
            <h2>{course.title}</h2>
            <div>{course.description}</div>
          </div>
        ))}
      </ul>
    </div>
  );
}
