
import rawData from './music_source.json';

export type Course = {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  image: string;
};

export const featuredCourses: Course[] = rawData.courses.filter(
  (course: any) => course.isFeatured === true
);

export const allCourses: Course[] = rawData.courses;