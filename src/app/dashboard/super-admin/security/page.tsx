
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminSecurityPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Security & Compliance</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can monitor system security, view compliance status, and manage policies.</p>
        </CardContent>
      </Card>
    </div>
  );
}
