import { getAllCourses } from "@/lib/courses";
import Link from "next/link";

export default async function CoursesList() {
  const courses = await getAllCourses();

  return (
    <div>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link href={`/courses/${course.slug}`}>
              <h2>{course.title}</h2>
            </Link>
            <div>{course.description}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
