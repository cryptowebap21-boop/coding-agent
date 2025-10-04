import { Link, useLocation } from "wouter";
import { Moon, Sun, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" data-testid="link-home">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                CodeZen
              </span>
            </motion.div>
          </Link>

          <div className="flex items-center gap-4">
            {location === "/" ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" data-testid="link-dashboard">
                    Dashboard
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button data-testid="button-start-free">
                    Start Free
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/">
                  <Button variant="ghost" data-testid="link-landing">
                    Home
                  </Button>
                </Link>
                <Link href="/account">
                  <Button variant="ghost" data-testid="link-account">
                    Account
                  </Button>
                </Link>
              </>
            )}
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
