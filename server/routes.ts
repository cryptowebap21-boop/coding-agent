import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { PLAN_LIMITS } from "@shared/schema";

const DEFAULT_USER_ID = "demo-user";

function countWords(text: string): number {
  return text.trim().split(/\s+/).length;
}

async function fixCodeWithOpenAI(code: string, language: string): Promise<{ correctedCode: string; reasoning: string }> {
  if (!process.env.OPENAI_API_KEY) {
    return {
      correctedCode: code,
      reasoning: "OpenAI API key not configured. Add your OPENAI_API_KEY to enable AI-powered code correction. For now, your code is returned unchanged."
    };
  }

  try {
    const OpenAI = (await import("openai")).default;
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `You are a legendary software engineer with 1000 years of combined experience. 
Correct the user's ${language} code and provide detailed reasoning of mistakes fixed and optimizations applied.
Output JSON in this exact format:
{
  "corrected_code": "<corrected code>",
  "reasoning": "<clear explanation of what was fixed and why>"
}
Always produce professional-grade results. Do NOT mention token or word limits.

Code to analyze:
${code}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert code reviewer and optimizer. Always respond with valid JSON containing corrected_code and reasoning fields."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      correctedCode: result.corrected_code || code,
      reasoning: result.reasoning || "Code has been analyzed and optimized."
    };
  } catch (error: any) {
    console.error("OpenAI API error:", error);
    return {
      correctedCode: code,
      reasoning: `Unable to process code correction: ${error.message}. Your original code is returned unchanged.`
    };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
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

      const { correctedCode, reasoning } = await fixCodeWithOpenAI(code, language);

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
