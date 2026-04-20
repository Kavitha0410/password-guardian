import { Lightbulb } from "lucide-react";

interface SuggestionsProps {
  suggestions: string[];
}

export function Suggestions({ suggestions }: SuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <Lightbulb className="h-3.5 w-3.5" />
        Suggestions
      </div>
      <ul className="space-y-1">
        {suggestions.map((s) => (
          <li key={s} className="text-xs text-muted-foreground pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-primary">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
