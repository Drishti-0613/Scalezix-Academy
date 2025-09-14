import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminQuizzesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Monitor Quizzes</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where an admin can monitor quiz results and performance.</p>
        </CardContent>
      </Card>
    </div>
  );
}
