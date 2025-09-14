import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StudentQuizzesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>My Quizzes</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can attempt quizzes and view their scores.</p>
        </CardContent>
      </Card>
    </div>
  );
}
