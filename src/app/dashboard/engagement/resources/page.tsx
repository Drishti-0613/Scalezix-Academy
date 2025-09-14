import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResourcesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can upload and manage resources like slides, notes, and documents.</p>
        </CardContent>
      </Card>
    </div>
  );
}
