import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Code2, Brain, Check, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";

const features = [
  {
    icon: Code2,
    title: "Instant Error Detection",
    description: "Automatically identify and fix syntax errors, logical bugs, and code smells in seconds."
  },
  {
    icon: Zap,
    title: "Smart Optimization",
    description: "Transform your code into efficient, performant solutions with intelligent refactoring."
  },
  {
    icon: Brain,
    title: "Expert Reasoning",
    description: "Understand every change with detailed explanations of fixes and optimizations applied."
  }
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    requests: "2 requests/day",
    maxWords: "300 words max",
    features: [
      "Basic code correction",
      "Error explanations",
      "Support for 6 languages",
      "Community support"
    ],
    cta: "Start Free",
    popular: false
  },
  {
    name: "Premium",
    price: "$19",
    period: "per month",
    requests: "40 requests/day",
    maxWords: "800 words max",
    features: [
      "Everything in Free",
      "Advanced optimizations",
      "Priority processing",
      "Email support",
      "Code history"
    ],
    cta: "Upgrade Now",
    popular: true
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    requests: "80 requests/day",
    maxWords: "1,500 words max",
    features: [
      "Everything in Premium",
      "Maximum code capacity",
      "Fastest processing",
      "Dedicated support",
      "API access"
    ],
    cta: "Go Pro",
    popular: false
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 lg:px-8 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-4"
          >
            <Badge variant="outline" className="px-4 py-2 text-base border-primary/50">
              Elite Code Optimization Platform
            </Badge>
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            CodeZen — Fix, Optimize,<br />and Level Up Your Code
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
            Automatically correct errors, optimize logic, and understand every fix with expert reasoning.
            The professional-grade code optimizer trusted by developers worldwide.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-free-trial">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" data-testid="button-view-plans">
              View Plans
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Developers Choose CodeZen
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powered by advanced optimization algorithms for professional-grade results
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={item}>
                <Card className="h-full hover-elevate transition-all duration-300 border-card-border">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your coding needs
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {plans.map((plan, index) => (
              <motion.div key={index} variants={item}>
                <Card className={`h-full relative ${plan.popular ? 'border-primary shadow-lg shadow-primary/20' : 'border-card-border'} hover-elevate transition-all duration-300`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="px-4 py-1">Most Popular</Badge>
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground ml-2">/{plan.period}</span>
                    </div>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm font-medium text-primary">{plan.requests}</p>
                      <p className="text-sm text-muted-foreground">{plan.maxWords}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link href="/dashboard" className="w-full">
                      <Button
                        className="w-full"
                        variant={plan.popular ? "default" : "outline"}
                        data-testid={`button-plan-${plan.name.toLowerCase()}`}
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <p className="text-muted-foreground">
            © 2025 CodeZen. All rights reserved. Elevating code quality worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
}
