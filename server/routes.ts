import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { PLAN_LIMITS } from "@shared/schema";

const DEFAULT_USER_ID = "demo-user";

function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}

function calculatePromoEndTime(): Date {
  const now = Date.now();
  const FORTY_EIGHT_HOURS = 48 * 60 * 60 * 1000;
  const currentWindowStart = Math.floor(now / FORTY_EIGHT_HOURS) * FORTY_EIGHT_HOURS;
  const promoEndsAt = new Date(currentWindowStart + FORTY_EIGHT_HOURS);
  return promoEndsAt;
}

async function fixCodeWithOpenRouter(code: string, language: string): Promise<{ correctedCode: string; reasoning: string }> {
  if (!process.env.OPENROUTER_API_KEY) {
    return {
      correctedCode: code,
      reasoning: "OpenRouter API key not configured. Add your OPENROUTER_API_KEY to enable AI-powered code correction. For now, your code is returned unchanged."
    };
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "deepseek/deepseek-chat-v3.1:free",
        messages: [
          {
            role: "system",
            content: "You are CodeZen, the ultimate 1000-year coding genius mentor. Detect, fix, optimize, and explain code in the clearest possible way, using concise and professional language. Always respond with valid JSON containing 'corrected_code' and 'reasoning' fields."
          },
          {
            role: "user",
            content: `Analyze and fix this ${language} code. Return JSON with:
{
  "corrected_code": "<the fixed code>",
  "reasoning": "<clear explanation of what was fixed and why>"
}

Code to analyze:
${code}`
          }
        ],
        temperature: 0.7,
      })
    });

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from OpenRouter");
    }

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const result = jsonMatch ? JSON.parse(jsonMatch[0]) : { corrected_code: code, reasoning: content };
    
    return {
      correctedCode: result.corrected_code || code,
      reasoning: result.reasoning || "Code has been analyzed and optimized."
    };
  } catch (error: any) {
    console.error("OpenRouter API error:", error);
    return {
      correctedCode: code,
      reasoning: "CodeZen servers are busy — please try again in a moment or upgrade your plan for priority access."
    };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/promo", (req, res) => {
    const promoEndsAt = calculatePromoEndTime();
    res.json({
      promo_active: true,
      promo_ends_at: promoEndsAt.toISOString(),
      original_price: 60,
      discounted_price: 47.99,
      discount_percent: 20
    });
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (name.length > 100 || email.length > 100 || message.length > 1000) {
        return res.status(400).json({ message: "Input too long" });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email address" });
      }

      await storage.createContactMessage({ name, email, message });

      res.json({ 
        success: true,
        message: "Thanks! We'll get back to you within 48 hours." 
      });
    } catch (error: any) {
      console.error("Error in /api/contact:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/fix", async (req, res) => {
    try {
      const { code, language = "javascript" } = req.body;

      if (!code || typeof code !== "string") {
        return res.status(400).json({ message: "Code is required" });
      }

      let user = await storage.getUser(DEFAULT_USER_ID);
      if (!user) {
        user = await storage.createUser(DEFAULT_USER_ID, "free");
      }

      const now = new Date();
      const lastReset = new Date(user.lastResetDate);
      const shouldReset = now.getDate() !== lastReset.getDate() || 
                         now.getMonth() !== lastReset.getMonth() || 
                         now.getFullYear() !== lastReset.getFullYear();

      if (shouldReset) {
        user = await storage.resetDailyUsage(DEFAULT_USER_ID);
      }

      const planLimit = PLAN_LIMITS[user.plan];
      
      if (user.requestsUsedToday >= planLimit.requests) {
        return res.status(429).json({ 
          message: "Daily request limit reached. Upgrade your plan for more requests." 
        });
      }

      const wordCount = countWords(code);
      if (wordCount > planLimit.maxWords) {
        return res.status(400).json({ 
          message: `Your snippet exceeds your current plan's limit of ${planLimit.maxWords} words. Upgrade to process larger code.` 
        });
      }

      const { correctedCode, reasoning } = await fixCodeWithOpenRouter(code, language);

      user = await storage.updateUserUsage(DEFAULT_USER_ID);

      const submission = await storage.createSubmission({
        userId: DEFAULT_USER_ID,
        codeInput: code,
        correctedCode,
        reasoning,
        language,
      });

      res.json(submission);
    } catch (error: any) {
      console.error("Error in /api/fix:", error);
      res.status(500).json({ message: "Internal server error: " + error.message });
    }
  });

  app.get("/api/user", async (req, res) => {
    try {
      let user = await storage.getUser(DEFAULT_USER_ID);
      if (!user) {
        user = await storage.createUser(DEFAULT_USER_ID, "free");
      }

      const now = new Date();
      const lastReset = new Date(user.lastResetDate);
      const shouldReset = now.getDate() !== lastReset.getDate() || 
                         now.getMonth() !== lastReset.getMonth() || 
                         now.getFullYear() !== lastReset.getFullYear();

      if (shouldReset) {
        user = await storage.resetDailyUsage(DEFAULT_USER_ID);
      }

      res.json(user);
    } catch (error: any) {
      console.error("Error in /api/user:", error);
      res.status(500).json({ message: "Internal server error: " + error.message });
    }
  });

  app.get("/api/history", async (req, res) => {
    try {
      const history = await storage.getUserHistory(DEFAULT_USER_ID, 20);
      res.json(history);
    } catch (error: any) {
      console.error("Error in /api/history:", error);
      res.status(500).json({ message: "Internal server error: " + error.message });
    }
  });

  app.post("/api/upgrade", async (req, res) => {
    try {
      const { plan } = req.body;
      
      if (!["free", "premium", "pro"].includes(plan)) {
        return res.status(400).json({ message: "Invalid plan" });
      }

      res.json({ 
        message: "Stripe integration coming soon",
        plan,
        note: "This endpoint will handle plan upgrades via Stripe in the future"
      });
    } catch (error: any) {
      console.error("Error in /api/upgrade:", error);
      res.status(500).json({ message: "Internal server error: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
