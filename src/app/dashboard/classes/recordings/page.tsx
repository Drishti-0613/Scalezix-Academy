import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RecordingsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Recorded Lectures</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can upload and manage recorded lectures.</p>
        </CardContent>
      </Card>
    </div>
  );
}
