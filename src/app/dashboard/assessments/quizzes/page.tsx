import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function QuizzesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Quizzes</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can create and evaluate quizzes.</p>
        </CardContent>
      </Card>
    </div>
  );
}
