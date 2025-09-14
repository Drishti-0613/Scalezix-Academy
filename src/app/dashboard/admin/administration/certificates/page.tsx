import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminCertificatesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Issue Platform Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can approve and issue platform-wide certificates.</p>
        </CardContent>
      </Card>
    </div>
  );
}
