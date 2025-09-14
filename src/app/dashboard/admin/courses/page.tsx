import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminCoursesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Course Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can approve, edit, or remove courses submitted by instructors.</p>
        </CardContent>
      </Card>
    </div>
  );
}
