import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentLiveClassesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Join Live Class</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can join scheduled live classes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
