import { getCourseBySlug } from "@/lib/courses";
import { notFound } from "next/navigation";

type CoursePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CoursesItem({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <div>
      <h2>{course.title}</h2>
      <div>{course.description}</div>
    </div>
  );
}
