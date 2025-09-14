import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminRecordingsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Monitor Recordings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can review uploaded recorded sessions for quality control.</p>
        </CardContent>
      </Card>
    </div>
  );
}
