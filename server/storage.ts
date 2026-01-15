import { type User, type InsertUser, type ContactSubmission, type StoredContactSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactSubmission(submission: ContactSubmission): Promise<StoredContactSubmission>;
  getContactSubmissions(): Promise<StoredContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactSubmissions: Map<string, StoredContactSubmission>;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactSubmission(submission: ContactSubmission): Promise<StoredContactSubmission> {
    const id = randomUUID();
    const storedSubmission: StoredContactSubmission = {
      ...submission,
      id,
      submittedAt: new Date().toISOString(),
    };
    this.contactSubmissions.set(id, storedSubmission);
    return storedSubmission;
  }

  async getContactSubmissions(): Promise<StoredContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
