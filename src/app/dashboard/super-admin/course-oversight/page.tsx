
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminCourseOversightPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Course Oversight</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can approve, edit, or remove courses across the platform.</p>
        </CardContent>
      </Card>
    </div>
  );
}
