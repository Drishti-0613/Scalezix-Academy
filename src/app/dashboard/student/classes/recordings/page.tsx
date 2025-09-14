import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentRecordingsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Watch Recordings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can watch recorded class lectures.</p>
        </CardContent>
      </Card>
    </div>
  );
}
