
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminRevenuePage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Revenue & Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can track earnings, payouts, and revenue sources.</p>
        </CardContent>
      </Card>
    </div>
  );
}
