
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { dummyCourses } from "@/lib/dummy-data";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
        <p className="text-muted-foreground">
          Continue your learning journey. Here are the courses you are currently enrolled in.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dummyCourses.map((course) => (
          <Card key={course.id} className="flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <div className="relative h-48 w-full">
                <Image
                  src={course.imageUrl}
                  alt={course.title}
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint={course.imageHint}
                />
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col p-6">
              <CardTitle className="text-xl mb-2">{course.title}</CardTitle>
              <p className="text-sm text-muted-foreground flex-grow">{course.description}</p>
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">Progress</p>
                <Progress value={course.progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">{course.progress}% complete</p>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Link href={`/dashboard/courses/${course.id}`} passHref className="w-full">
                <Button className="w-full">Continue Learning</Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
