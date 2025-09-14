import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SingleCoursePage({ params }: { params: { courseId: string } }) {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Manage Course: {params.courseId}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an instructor can manage a single course with its lessons, students, and analytics.</p>
        </CardContent>
      </Card>
    </div>
  );
}
