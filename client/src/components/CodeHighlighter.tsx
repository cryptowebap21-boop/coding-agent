import { useEffect, useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface CodeHighlighterProps {
  code: string;
  language: string;
  showCopy?: boolean;
}

export function CodeHighlighter({ code, language, showCopy = true }: CodeHighlighterProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    toast({
      title: "Copied to clipboard",
      description: "Code has been copied successfully",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      {showCopy && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 z-10"
          onClick={handleCopy}
          data-testid="button-copy-code"
        >
          {copied ? (
            <Check className="h-4 w-4 text-primary" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      )}
      <pre className="bg-card border border-card-border rounded-lg p-4 overflow-x-auto">
        <code className={`language-${language} font-mono text-sm`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
