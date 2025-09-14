import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function QuestionBankPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Question Bank</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where instructors can manage a reusable question bank.</p>
        </CardContent>
      </Card>
    </div>
  );
}
