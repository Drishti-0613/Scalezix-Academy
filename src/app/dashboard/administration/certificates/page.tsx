import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CertificatesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Issue Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can approve and issue course completion certificates.</p>
        </CardContent>
      </Card>
    </div>
  );
}
