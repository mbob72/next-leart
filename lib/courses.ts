export type Course = {
  id: string
  slug: string
  title: string
  description: string
  category: 'frontend' | 'backend' | 'career'
  level: 'beginner' | 'middle' | 'senior'
  isPublished: boolean
  updatedAt: string
}

export const courses: Course[] = [
  {
    id: '1',
    slug: 'react-performance',
    title: 'React Performance Deep Dive',
    description: 'Learn how to diagnose and fix performance issues in React apps.',
    category: 'frontend',
    level: 'senior',
    isPublished: true,
    updatedAt: '2026-05-01',
  },
  {
    id: '2',
    slug: 'nextjs-app-router',
    title: 'Next.js App Router in Practice',
    description: 'Build production-ready apps with the Next.js App Router.',
    category: 'frontend',
    level: 'middle',
    isPublished: true,
    updatedAt: '2026-05-10',
  },
  {
    id: '3',
    slug: 'system-design-for-frontend',
    title: 'System Design for Frontend Engineers',
    description: 'Architecture, trade-offs, caching, APIs, and performance.',
    category: 'career',
    level: 'senior',
    isPublished: false,
    updatedAt: '2026-05-12',
  },
]

export async function getPublishedCourses() {
  return courses.filter((course) => course.isPublished)
}

export async function getAllCourses() {
  return courses
}

export async function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug)
}