import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminAssignmentsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Monitor Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can monitor student assignment submissions.</p>
        </CardContent>
      </Card>
    </div>
  );
}
