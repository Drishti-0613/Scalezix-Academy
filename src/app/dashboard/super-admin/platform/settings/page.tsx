
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminPlatformSettingsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Platform Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can manage branding, theme, and platform-wide configurations.</p>
        </CardContent>
      </Card>
    </div>
  );
}
