import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentDiscussionsPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Discussion Forum</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can ask questions and interact with peers and instructors.</p>
        </CardContent>
      </Card>
    </div>
  );
}
