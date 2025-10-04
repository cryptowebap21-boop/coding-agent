import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CodeHighlighter } from "@/components/CodeHighlighter";
import { Loader2, Sparkles, History } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { User, CodeSubmission } from "@shared/schema";
import { PLAN_LIMITS } from "@shared/schema";

const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "php", label: "PHP" },
  { value: "ruby", label: "Ruby" },
];

export default function Dashboard() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [selectedSubmission, setSelectedSubmission] = useState<CodeSubmission | null>(null);
  const { toast } = useToast();

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: history = [] } = useQuery<CodeSubmission[]>({
    queryKey: ["/api/history"],
  });

  const fixCodeMutation = useMutation({
    mutationFn: async (data: { code: string; language: string }) => {
      const response = await apiRequest("POST", "/api/fix", data);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to fix code");
      }
      return response.json();
    },
    onSuccess: (data) => {
      setSelectedSubmission(data);
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
      toast({
        title: "Code analyzed successfully!",
        description: "Your optimized code is ready.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = () => {
    if (!code.trim()) {
      toast({
        title: "No code provided",
        description: "Please enter some code to analyze.",
        variant: "destructive",
      });
      return;
    }

    const wordCount = code.trim().split(/\s+/).length;
    const limit = user ? PLAN_LIMITS[user.plan].maxWords : PLAN_LIMITS.free.maxWords;

    if (wordCount > limit) {
      toast({
        title: "Code too long",
        description: `Your snippet exceeds your current plan's limit of ${limit} words. Upgrade to process larger code.`,
        variant: "destructive",
      });
      return;
    }

    fixCodeMutation.mutate({ code, language });
  };

  const planLimits = user ? PLAN_LIMITS[user.plan] : PLAN_LIMITS.free;
  const usagePercent = user ? (user.requestsUsedToday / planLimits.requests) * 100 : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Code Optimizer</h1>
              <p className="text-muted-foreground">
                Paste your code below and let CodeZen work its magic
              </p>
            </div>
            {user && (
              <Card className="border-card-border">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <Badge variant={user.plan === "pro" ? "default" : "secondary"} className="mb-2">
                        {user.plan.toUpperCase()}
                      </Badge>
                      <p className="text-sm text-muted-foreground">
                        {user.requestsUsedToday} / {planLimits.requests} requests today
                      </p>
                    </div>
                    <div className="w-32">
                      <Progress value={usagePercent} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <Card className="border-card-border">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <CardTitle>Code Input</CardTitle>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-40" data-testid="select-language">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map(lang => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <CardDescription>
                Maximum {planLimits.maxWords} words for {user?.plan || "free"} plan
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// Paste your code here..."
                className="min-h-96 font-mono text-sm resize-none"
                data-testid="input-code"
              />
              <Button
                onClick={handleSubmit}
                disabled={fixCodeMutation.isPending || !code.trim()}
                className="w-full mt-4"
                size="lg"
                data-testid="button-analyze-code"
              >
                {fixCodeMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Analyze Code
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {fixCodeMutation.isPending ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="border-card-border">
                    <CardContent className="flex items-center justify-center min-h-96">
                      <div className="text-center">
                        <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                        <p className="text-lg font-medium">Analyzing your code...</p>
                        <p className="text-sm text-muted-foreground">
                          Our optimization engine is working its magic
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : selectedSubmission ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <Card className="border-card-border">
                    <CardHeader>
                      <CardTitle>Corrected Code</CardTitle>
                      <CardDescription>
                        Optimized and error-free version
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeHighlighter
                        code={selectedSubmission.correctedCode}
                        language={selectedSubmission.language}
                      />
                    </CardContent>
                  </Card>

                  <Card className="border-card-border">
                    <CardHeader>
                      <CardTitle>Expert Reasoning</CardTitle>
                      <CardDescription>
                        Detailed explanation of changes
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-sm leading-relaxed">
                          {selectedSubmission.reasoning}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="border-card-border">
                    <CardContent className="flex items-center justify-center min-h-96">
                      <div className="text-center">
                        <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-lg font-medium text-muted-foreground">
                          No code analyzed yet
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Submit your code to see optimized results
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* History Section */}
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <Card className="border-card-border">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  <CardTitle>Recent Submissions</CardTitle>
                </div>
                <CardDescription>
                  Your code optimization history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {history.slice(0, 5).map((submission) => (
                    <motion.div
                      key={submission.id}
                      whileHover={{ scale: 1.01 }}
                      className="p-4 rounded-lg border border-border hover-elevate cursor-pointer"
                      onClick={() => setSelectedSubmission(submission)}
                      data-testid={`history-item-${submission.id}`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">{submission.language}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(submission.timestamp).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-sm font-mono truncate text-muted-foreground">
                            {submission.codeInput.substring(0, 100)}...
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
