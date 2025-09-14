import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentAssignmentsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>My Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can view and submit their assignments.</p>
        </CardContent>
      </Card>
    </div>
  );
}
