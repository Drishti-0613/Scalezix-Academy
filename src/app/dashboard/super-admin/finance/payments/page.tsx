
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminPaymentManagementPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Payment Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can handle refunds, failed transactions, and view payment history.</p>
        </CardContent>
      </Card>
    </div>
  );
}
