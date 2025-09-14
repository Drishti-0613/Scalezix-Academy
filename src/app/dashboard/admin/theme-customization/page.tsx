import { ThemeCustomizerForm } from "@/components/dashboard/theme-customizer-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ThemeCustomizationPage() {
  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">Theme & Palette Generator</CardTitle>
          <CardDescription>
            Describe your organization, mission, and values. Our AI will suggest a theme, color palette, and font that aligns with your brand identity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThemeCustomizerForm />
        </CardContent>
      </Card>
    </div>
  );
}
