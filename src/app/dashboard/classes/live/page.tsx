import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LiveClassesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Live Classes</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can schedule and host live classes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
