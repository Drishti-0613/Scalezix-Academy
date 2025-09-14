
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuperAdminAdminManagementPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Admin Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where a super admin can manage platform admins with CRUD operations.</p>
        </CardContent>
      </Card>
    </div>
  );
}
