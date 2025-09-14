
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminBillingPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Billing Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can manage subscription plans, invoices, and renewals.</p>
        </CardContent>
      </Card>
    </div>
  );
}
