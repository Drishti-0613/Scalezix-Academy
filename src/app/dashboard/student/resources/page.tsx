import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentResourcesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Course Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can access study materials, notes, and other learning content.</p>
        </CardContent>
      </Card>
    </div>
  );
}
