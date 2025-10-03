import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // In a real app, you would send an email here
      console.log('Contact form submission received:', submission);
      
      res.json({ 
        success: true, 
        message: 'Message received successfully!',
        id: submission.id 
      });
    } catch (error) {
      res.status(400).json({ 
        success: false, 
        message: 'Invalid form data',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get all contact submissions (for admin/debugging)
  app.get("/api/contact/submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ 
        error: 'Failed to fetch submissions' 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
