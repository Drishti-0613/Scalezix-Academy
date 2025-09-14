import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentCertificatesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>My Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can view and download their earned certificates.</p>
        </CardContent>
      </Card>
    </div>
  );
}
