import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BrowseCoursesPage() {
  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Browse Courses</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is where students can browse and enroll in new courses.</p>
        </CardContent>
      </Card>
    </div>
  );
}
