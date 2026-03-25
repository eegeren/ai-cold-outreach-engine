import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ImprovementSuggestions({ suggestions }: { suggestions: string[] }) {
  return (
    <Card className="bg-[linear-gradient(180deg,rgba(19,34,56,0.98),rgba(26,47,75,0.98))] text-white">
      <CardHeader>
        <CardTitle className="text-white">Improvement suggestions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {suggestions.map((suggestion) => (
          <div key={suggestion} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-200">
            {suggestion}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
