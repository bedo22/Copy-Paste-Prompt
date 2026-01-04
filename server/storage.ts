import { db } from "./db";
import {
  users, jobs, applications,
  type User, type InsertUser,
  type Job, type InsertJob,
  type Application, type InsertApplication
} from "@shared/schema";
import { eq, like, and, ilike, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser & { id: string }): Promise<User>;
  
  getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string;
    remote?: boolean;
  }): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob & { employerId: string }): Promise<Job>;
  
  createApplication(app: InsertApplication & { userId: string }): Promise<Application>;
  getApplicationsForJob(jobId: string): Promise<{ application: Application; user: User }[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser & { id: string }): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string;
    remote?: boolean;
  }): Promise<Job[]> {
    let conditions = [];
    
    if (filters?.search) {
      conditions.push(
        sql`(${jobs.title} ILIKE ${`%${filters.search}%`} OR ${jobs.companyName} ILIKE ${`%${filters.search}%`})`
      );
    }
    
    if (filters?.location) {
      conditions.push(ilike(jobs.location, `%${filters.location}%`));
    }

    if (filters?.type) {
      // Assuming type matches one of the values or array overlap if type was array, but schema says text
      conditions.push(eq(jobs.type, filters.type));
    }
    
    if (filters?.remote) {
      conditions.push(eq(jobs.locationType, 'remote'));
    }

    if (conditions.length > 0) {
      return await db.select().from(jobs).where(and(...conditions));
    }
    
    return await db.select().from(jobs);
  }

  async getJob(id: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob & { employerId: string }): Promise<Job> {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }

  async createApplication(app: InsertApplication & { userId: string }): Promise<Application> {
    const [newApp] = await db.insert(applications).values(app).returning();
    return newApp;
  }

  async getApplicationsForJob(jobId: string): Promise<{ application: Application; user: User }[]> {
    const results = await db.select({
      application: applications,
      user: users,
    })
    .from(applications)
    .innerJoin(users, eq(applications.userId, users.id))
    .where(eq(applications.jobId, jobId));
    
    return results;
  }
}

export const storage = new DatabaseStorage();
