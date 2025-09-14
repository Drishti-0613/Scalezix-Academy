import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DiscussionsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Discussion Forums</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can moderate discussion forums and answer student queries.</p>
        </CardContent>
      </Card>
    </div>
  );
}
