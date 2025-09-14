"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FormState, getThemeSuggestions } from "@/lib/actions";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2 } from "lucide-react";

const initialState: FormState = {
  message: "",
  palette: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Generating..." : "Generate Suggestions"}
    </Button>
  );
}

export function ThemeCustomizerForm() {
  const [state, formAction] = useFormState(getThemeSuggestions, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.error) {
      toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Textarea
          name="description"
          placeholder="e.g., We are a non-profit focused on environmental conservation through community education and action..."
          rows={6}
        />
        {state.error && state.message && (
          <p className="text-sm text-destructive">{state.message}</p>
        )}
      </div>
      <SubmitButton />

      {state.palette && (
        <Card className="mt-6 animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-primary" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Suggested Theme</h3>
              <p>{state.palette.themeSuggestion}</p>
            </div>
            <div>
              <h3 className="font-semibold">Suggested Font</h3>
              <p>{state.palette.fontSuggestion}</p>
            </div>
            <div>
              <h3 className="font-semibold">Color Palette</h3>
              <div className="flex space-x-4 mt-2">
                <div className="flex flex-col items-center">
                  <div
                    className="h-16 w-16 rounded-lg border"
                    style={{ backgroundColor: state.palette.primaryColor }}
                  ></div>
                  <span className="text-xs mt-1">Primary</span>
                  <span className="text-xs text-muted-foreground">{state.palette.primaryColor}</span>
                </div>
                <div className="flex flex-col items-center">
                  <div
                    className="h-16 w-16 rounded-lg border"
                    style={{ backgroundColor: state.palette.secondaryColor }}
                  ></div>
                  <span className="text-xs mt-1">Secondary</span>
                   <span className="text-xs text-muted-foreground">{state.palette.secondaryColor}</span>
                </div>
                <div className="flex flex-col items-center">
                  <div
                    className="h-16 w-16 rounded-lg border"
                    style={{ backgroundColor: state.palette.accentColor }}
                  ></div>
                  <span className="text-xs mt-1">Accent</span>
                   <span className="text-xs text-muted-foreground">{state.palette.accentColor}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
