import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDiscussionsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Moderate Discussions</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can moderate discussion forums.</p>
        </CardContent>
      </Card>
    </div>
  );
}
