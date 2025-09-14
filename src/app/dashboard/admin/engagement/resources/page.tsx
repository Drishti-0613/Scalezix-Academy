import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminResourcesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Manage Shared Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can manage shared resources.</p>
        </CardContent>
      </Card>
    </div>
  );
}
