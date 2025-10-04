import { db } from "@db";
import { users, codeSubmissions, contactMessages, type User, type InsertUser, type CodeSubmission, type InsertCodeSubmission, type ContactMessage, type InsertContactMessage, PLAN_LIMITS } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(userId: string): Promise<User | undefined>;
  createUser(userId: string, plan?: "free" | "premium" | "pro"): Promise<User>;
  updateUserUsage(userId: string): Promise<User>;
  resetDailyUsage(userId: string): Promise<User>;
  createSubmission(submission: InsertCodeSubmission): Promise<CodeSubmission>;
  getUserHistory(userId: string, limit?: number): Promise<CodeSubmission[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private submissions: Map<string, CodeSubmission>;
  private submissionCounter: number;

  constructor() {
    this.users = new Map();
    this.submissions = new Map();
    this.submissionCounter = 0;
  }

  async getUser(userId: string): Promise<User | undefined> {
    return this.users.get(userId);
  }

  async createUser(userId: string, plan: "free" | "premium" | "pro" = "free"): Promise<User> {
    const user: User = {
      id: Math.random().toString(36).substring(7),
      userId,
      plan,
      requestsUsedToday: 0,
      lastResetDate: new Date(),
    };
    this.users.set(userId, user);
    return user;
  }

  async updateUserUsage(userId: string): Promise<User> {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const now = new Date();
    const lastReset = new Date(user.lastResetDate);
    const shouldReset = now.getDate() !== lastReset.getDate() || 
                       now.getMonth() !== lastReset.getMonth() || 
                       now.getFullYear() !== lastReset.getFullYear();

    if (shouldReset) {
      user.requestsUsedToday = 1;
      user.lastResetDate = now;
    } else {
      user.requestsUsedToday += 1;
    }

    this.users.set(userId, user);
    return user;
  }

  async resetDailyUsage(userId: string): Promise<User> {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error("User not found");
    }
    user.requestsUsedToday = 0;
    user.lastResetDate = new Date();
    this.users.set(userId, user);
    return user;
  }

  async createSubmission(submission: InsertCodeSubmission): Promise<CodeSubmission> {
    const id = `sub_${this.submissionCounter++}`;
    const newSubmission: CodeSubmission = {
      id,
      ...submission,
      timestamp: new Date(),
    };
    this.submissions.set(id, newSubmission);
    return newSubmission;
  }

  async getUserHistory(userId: string, limit: number = 10): Promise<CodeSubmission[]> {
    const userSubmissions = Array.from(this.submissions.values())
      .filter(sub => sub.userId === userId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
    return userSubmissions;
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const contactMessage: ContactMessage = {
      id: Math.random().toString(36).substring(7),
      ...message,
      timestamp: new Date(),
    };
    return contactMessage;
  }
}

export class DbStorage implements IStorage {
  async getUser(userId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.userId, userId)).limit(1);
    return user;
  }

  async createUser(userId: string, plan: "free" | "premium" | "pro" = "free"): Promise<User> {
    const [user] = await db.insert(users).values({ userId, plan }).returning();
    return user;
  }

  async updateUserUsage(userId: string): Promise<User> {
    const user = await this.getUser(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const now = new Date();
    const lastReset = new Date(user.lastResetDate);
    const shouldReset = now.getDate() !== lastReset.getDate() || 
                       now.getMonth() !== lastReset.getMonth() || 
                       now.getFullYear() !== lastReset.getFullYear();

    if (shouldReset) {
      const [updated] = await db
        .update(users)
        .set({ requestsUsedToday: 1, lastResetDate: now })
        .where(eq(users.userId, userId))
        .returning();
      return updated;
    } else {
      const [updated] = await db
        .update(users)
        .set({ requestsUsedToday: user.requestsUsedToday + 1 })
        .where(eq(users.userId, userId))
        .returning();
      return updated;
    }
  }

  async resetDailyUsage(userId: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ requestsUsedToday: 0, lastResetDate: new Date() })
      .where(eq(users.userId, userId))
      .returning();
    return user;
  }

  async createSubmission(submission: InsertCodeSubmission): Promise<CodeSubmission> {
    const [newSubmission] = await db.insert(codeSubmissions).values(submission).returning();
    return newSubmission;
  }

  async getUserHistory(userId: string, limit: number = 10): Promise<CodeSubmission[]> {
    const history = await db
      .select()
      .from(codeSubmissions)
      .where(eq(codeSubmissions.userId, userId))
      .orderBy(codeSubmissions.timestamp)
      .limit(limit);
    return history.reverse();
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [contactMessage] = await db.insert(contactMessages).values(message).returning();
    return contactMessage;
  }
}

export const storage = new DbStorage();
