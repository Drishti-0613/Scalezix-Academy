import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminReportsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Platform Reports & Analytics</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can view reports and analytics for the platform.</p>
        </CardContent>
      </Card>
    </div>
  );
}
