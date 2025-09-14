
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminAnalyticsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Analytics & Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This page will show platform growth, engagement, and financial metrics with options to export data.</p>
        </CardContent>
      </Card>
    </div>
  );
}
