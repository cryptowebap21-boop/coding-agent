import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Code2, Brain, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FloatingCTA } from "@/components/FloatingCTA";
import { CountdownTimer } from "@/components/CountdownTimer";
import { useQuery } from "@tanstack/react-query";

interface PromoData {
  promo_active: boolean;
  promo_ends_at: string;
  original_price: number;
  discounted_price: number;
  discount_percent: number;
}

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
    maxWords: "300 words input",
    features: [
      "Basic code correction",
      "Error explanations",
      "Support for 6 languages",
      "Community support"
    ],
    cta: "Start Free",
    popular: false,
    promo: false
  },
  {
    name: "Premium",
    price: "$19",
    period: "per month",
    requests: "40 requests/day",
    maxWords: "800 words input",
    features: [
      "Everything in Free",
      "Advanced optimizations",
      "Priority processing",
      "Email support",
      "Code history"
    ],
    cta: "Upgrade Now",
    popular: true,
    promo: false
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    requests: "80 requests/day",
    maxWords: "1,500 words input",
    features: [
      "Everything in Premium",
      "Maximum code capacity",
      "Fastest processing",
      "Dedicated support",
      "API access"
    ],
    cta: "Go Pro",
    popular: false,
    promo: true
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
  const { data: promo } = useQuery<PromoData>({
    queryKey: ["/api/promo"],
    refetchInterval: 5 * 60 * 1000,
  });

  return (
    <div className="min-h-screen bg-[#1e1e2f] text-gray-200">
      <Navbar />
      <FloatingCTA />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <motion.div
          className="absolute inset-0 -z-10"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent-start), var(--accent-end))" }}
          />
        </motion.div>
        
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50 mb-6">
                Elite Code Optimization Platform
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
                <span className="gradient-text">CodeZen</span> — Fix, Optimize,<br />
                and Level Up Your Code
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Automatically correct errors, optimize logic, and understand every fix with expert reasoning.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/dashboard">
                  <button className="btn-accent text-lg px-8 py-3" data-testid="button-free-trial">
                    Start Free Trial
                  </button>
                </Link>
                <p className="text-sm text-gray-400">30-day money-back guarantee • Cancel anytime</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl p-6 shadow-2xl relative">
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl"
                  style={{
                    background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                    boxShadow: "0 6px 20px rgba(0, 255, 213, 0.15)"
                  }}
                />
                <div className="flex items-center gap-2 mb-4 pt-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-auto text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">JavaScript</span>
                </div>
                <pre className="text-sm font-mono bg-[#0f1724] rounded p-4 overflow-x-auto">
                  <code className="text-gray-300">{`function calculateSum(arr) {
  let total = 0;
  for(let i = 0; i < arr.length; i++)
    total += arr[i];
  return total;
}`}</code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white/[0.02]">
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
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Join 10,000+ developers using professional-grade code optimization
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
              <motion.div
                key={index}
                variants={item}
                whileHover={{ y: -6 }}
                className="transition-all duration-300"
              >
                <Card className="h-full border-white/10 bg-white/5 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/20">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: "linear-gradient(135deg, var(--accent-start), var(--accent-end))" }}
                    >
                      <feature.icon className="h-6 w-6 text-background" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm text-gray-400">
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
      <section id="pricing" className="py-24">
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
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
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
            {plans.map((plan, index) => {
              const showPromo = plan.promo && promo?.promo_active;
              const displayPrice = showPromo ? `$${promo.discounted_price}` : plan.price;
              
              return (
                <motion.div key={index} variants={item}>
                  <Card className={`h-full relative ${
                    plan.popular 
                      ? 'scale-105 border-[3px] border-transparent bg-gradient-to-tr from-white/[0.08] to-white/[0.12] shadow-2xl shadow-primary/30 animate-pulse-slow' 
                      : 'border-white/10 bg-white/5'
                  } backdrop-blur-sm hover-elevate transition-all duration-300`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold"
                          style={{
                            background: "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                            color: "#000"
                          }}
                        >
                          Most Popular
                        </span>
                      </div>
                    )}
                    {showPromo && (
                      <div className="absolute -top-4 right-4">
                        <Badge className="px-3 py-1 bg-red-500 text-white">
                          🔥 20% OFF — Limited Time
                        </Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <div className="mt-4">
                        {showPromo && (
                          <div className="mb-2">
                            <span className="text-xl line-through text-gray-500">Was ${promo.original_price}</span>
                          </div>
                        )}
                        <span className="text-4xl font-bold">{displayPrice}</span>
                        <span className="text-gray-400 ml-2">/{plan.period}</span>
                        {showPromo && (
                          <Badge className="ml-2 bg-green-500 text-white text-xs">Save 20%</Badge>
                        )}
                      </div>
                      <div className="mt-2 space-y-1">
                        <p className="text-sm font-medium text-primary">{plan.requests}</p>
                        <p className="text-sm text-gray-400">{plan.maxWords}</p>
                      </div>
                      {showPromo && (
                        <div className="mt-4">
                          <CountdownTimer />
                        </div>
                      )}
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
                      <p className="text-xs text-gray-500 mt-6">30-day money-back guarantee • Cancel anytime</p>
                    </CardContent>
                    <CardFooter>
                      <Link href="/dashboard" className="w-full">
                        <button
                          className={plan.popular || showPromo ? "btn-accent w-full justify-center" : "w-full border border-white/20 bg-white/5 hover:bg-white/10 rounded-2xl px-6 py-2 font-semibold transition-all"}
                          data-testid={`button-plan-${plan.name.toLowerCase()}`}
                        >
                          {showPromo ? "Claim discount — limited time" : plan.cta}
                        </button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-white/[0.02]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-xl font-bold gradient-text">CodeZen</span>
            
            <div className="flex items-center gap-6">
              <Link href="/about">
                <button className="text-gray-400 hover:text-white transition-colors text-sm">About</button>
              </Link>
              <Link href="/contact">
                <button className="text-gray-400 hover:text-white transition-colors text-sm">Contact</button>
              </Link>
              <Link href="/terms">
                <button className="text-gray-400 hover:text-white transition-colors text-sm">Terms</button>
              </Link>
              <Link href="/privacy">
                <button className="text-gray-400 hover:text-white transition-colors text-sm">Privacy</button>
              </Link>
            </div>
            
            <p className="text-sm text-gray-500">
              © 2025 CodeZen. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
