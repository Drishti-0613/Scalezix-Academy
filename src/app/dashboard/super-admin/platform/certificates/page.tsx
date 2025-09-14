
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminCertificatesControlPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Certificates Control</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can configure certificate templates and workflows.</p>
        </CardContent>
      </Card>
    </div>
  );
}
