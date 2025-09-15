
export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  imageUrl: string;
  imageHint: string;
  progress: number;
};

export const dummyCourses: Course[] = [
  {
    id: "1",
    title: "Introduction to Web Development",
    description: "Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.",
    instructor: "Jane Doe",
    imageUrl: "https://picsum.photos/seed/webdev/600/400",
    imageHint: "web development",
    progress: 65,
  },
  {
    id: "2",
    title: "Advanced React Patterns",
    description: "Master advanced concepts and patterns in React for building scalable applications.",
    instructor: "John Smith",
    imageUrl: "https://picsum.photos/seed/react/600/400",
    imageHint: "react code",
    progress: 30,
  },
  {
    id: "3",
    title: "UI/UX Design Principles",
    description: "Discover the core principles of user interface and user experience design.",
    instructor: "Emily White",
    imageUrl: "https://picsum.photos/seed/design/600/400",
    imageHint: "design sketch",
    progress: 80,
  },
  {
    id: "4",
    title: "Data Science with Python",
    description: "An in-depth guide to data analysis and machine learning using Python.",
    instructor: "Michael Brown",
    imageUrl: "https://picsum.photos/seed/datascience/600/400",
    imageHint: "data science",
    progress: 15,
  },
];
