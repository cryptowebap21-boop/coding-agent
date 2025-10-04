import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, TrendingUp, Calendar, Crown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import type { User } from "@shared/schema";
import { PLAN_LIMITS } from "@shared/schema";

export default function Account() {
  const { toast } = useToast();
  
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const handleUpgrade = (plan: string) => {
    toast({
      title: "Upgrade Coming Soon",
      description: `Stripe integration for ${plan} plan will be available shortly.`,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 lg:px-8 pt-24 pb-12">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-muted-foreground">Loading account...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 lg:px-8 pt-24 pb-12">
          <Card className="max-w-2xl mx-auto border-card-border">
            <CardContent className="flex items-center justify-center h-96">
              <div className="text-center">
                <p className="text-lg mb-4">No account found</p>
                <Button onClick={() => window.location.href = "/dashboard"} data-testid="button-get-started">
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const planLimits = PLAN_LIMITS[user.plan];
  const usagePercent = (user.requestsUsedToday / planLimits.requests) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 lg:px-8 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Account Settings</h1>
            <p className="text-muted-foreground">
              Manage your subscription and usage
            </p>
          </div>

          <div className="grid gap-6">
            {/* Current Plan */}
            <Card className="border-card-border">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Crown className="h-5 w-5 text-primary" />
                      Current Plan
                    </CardTitle>
                    <CardDescription>
                      Your subscription details and benefits
                    </CardDescription>
                  </div>
                  <Badge
                    variant={user.plan === "pro" ? "default" : "secondary"}
                    className="text-lg px-4 py-2"
                  >
                    {user.plan.toUpperCase()}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-card border border-card-border">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Daily Requests</span>
                    </div>
                    <p className="text-2xl font-bold">{planLimits.requests}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-card-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Max Words</span>
                    </div>
                    <p className="text-2xl font-bold">{planLimits.maxWords}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-card-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Member Since</span>
                    </div>
                    <p className="text-sm font-bold">
                      {new Date(user.lastResetDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {user.plan !== "pro" && (
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-4">
                      Unlock more power with a higher plan
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {user.plan === "free" && (
                        <>
                          <Button
                            onClick={() => handleUpgrade("Premium")}
                            data-testid="button-upgrade-premium"
                          >
                            Upgrade to Premium - $19/mo
                          </Button>
                          <Button
                            onClick={() => handleUpgrade("Pro")}
                            variant="outline"
                            data-testid="button-upgrade-pro"
                          >
                            Upgrade to Pro - $49/mo
                          </Button>
                        </>
                      )}
                      {user.plan === "premium" && (
                        <Button
                          onClick={() => handleUpgrade("Pro")}
                          data-testid="button-upgrade-pro"
                        >
                          Upgrade to Pro - $49/mo
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Usage Stats */}
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Today's Usage</CardTitle>
                <CardDescription>
                  Resets daily at midnight UTC
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">
                      {user.requestsUsedToday} / {planLimits.requests} requests used
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(usagePercent)}%
                    </span>
                  </div>
                  <Progress value={usagePercent} className="h-3" />
                </div>

                {usagePercent >= 80 && (
                  <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                    <p className="text-sm">
                      {usagePercent >= 100
                        ? "You've reached your daily limit. Upgrade for more requests!"
                        : "You're running low on requests. Consider upgrading for higher limits."}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Account Info */}
            <Card className="border-card-border">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>
                  Your CodeZen account details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    User ID
                  </label>
                  <p className="mt-1 font-mono text-sm" data-testid="text-user-id">
                    {user.userId}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Plan Type
                  </label>
                  <p className="mt-1" data-testid="text-plan">
                    {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Last Reset
                  </label>
                  <p className="mt-1">
                    {new Date(user.lastResetDate).toLocaleString()}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
