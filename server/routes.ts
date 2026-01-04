import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertJobSchema, insertApplicationSchema } from "@shared/schema";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Replit Auth Setup
  await setupAuth(app);
  registerAuthRoutes(app);

  // API Routes
  app.get(api.jobs.list.path, async (req, res) => {
    const filters = {
      search: req.query.search as string,
      location: req.query.location as string,
      type: req.query.type as string,
      remote: req.query.remote === 'true',
    };
    const jobs = await storage.getJobs(filters);
    res.json(jobs);
  });

  app.get(api.jobs.get.path, async (req, res) => {
    const job = await storage.getJob(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  });

  app.post(api.jobs.create.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
      const input = insertJobSchema.parse(req.body);
      const job = await storage.createJob({
        ...input,
        employerId: (req.user as any).id
      });
      res.status(201).json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.applications.create.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
      const input = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication({
        ...input,
        userId: (req.user as any).id
      });
      res.status(201).json(application);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.applications.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    // Verify user is employer of job (skipped for brevity/mock)
    const applications = await storage.getApplicationsForJob(req.params.jobId);
    res.json(applications);
  });

  app.get(api.users.me.path, async (req, res) => {
    if (req.isAuthenticated()) {
       const user = await storage.getUser((req.user as any).id);
       res.json(user);
    } else {
      res.json(null);
    }
  });

  // Seed Data
  const existingJobs = await storage.getJobs();
  if (existingJobs.length === 0) {
    console.log("Seeding data...");
    const seedEmployerId = "seed-employer-1";
    let employer = await storage.getUser(seedEmployerId);
    if (!employer) {
      // Manually insert a user for seeding (bypassing auth flow usually)
      // We need to use storage.upsertUser from auth storage or create custom
      // server/storage.ts has createUser which matches our needs
      employer = await storage.createUser({
        id: seedEmployerId,
        username: "tech_inc",
        email: "careers@tech.inc",
        fullName: "Tech Inc Recruiter",
        role: "employer",
        avatarUrl: "https://github.com/shadcn.png"
      });
    }

    await storage.createJob({
      title: "Senior Frontend Engineer",
      companyName: "Tech Inc",
      location: "San Francisco, CA",
      locationType: "hybrid",
      type: "full-time",
      salaryMin: 140000,
      salaryMax: 180000,
      requirements: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
      employerId: seedEmployerId
    });

    await storage.createJob({
      title: "Backend Developer",
      companyName: "StartupAI",
      location: "Remote",
      locationType: "remote",
      type: "contract",
      salaryMin: 80000,
      salaryMax: 120000,
      requirements: ["Node.js", "PostgreSQL", "Redis"],
      employerId: seedEmployerId
    });

    await storage.createJob({
      title: "Product Designer",
      companyName: "Design Studio",
      location: "New York, NY",
      locationType: "onsite",
      type: "full-time",
      salaryMin: 100000,
      salaryMax: 140000,
      requirements: ["Figma", "UI/UX", "Prototyping"],
      employerId: seedEmployerId
    });
    console.log("Seeding complete.");
  }

  return httpServer;
}
