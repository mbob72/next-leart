import { getAllCourses } from "@/lib/courses";

export default async function CorsesList() {
  const courses = await getAllCourses();

  return (
    <div>
      Hi! Here is a courses:
      {courses.map((c) => (
        <li key={c.id}>
          <h2>{c.title}</h2>
          <div>{c.description}</div>
        </li>
      ))}
    </div>
  );
}
