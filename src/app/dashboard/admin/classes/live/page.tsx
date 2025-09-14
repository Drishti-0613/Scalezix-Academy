import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminLiveClassesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Monitor Live Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can view or monitor ongoing live classes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
