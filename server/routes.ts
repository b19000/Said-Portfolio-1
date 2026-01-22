import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY 
  ? new Resend(process.env.RESEND_API_KEY) 
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createMessage(input);

      if (resend) {
        try {
          await resend.emails.send({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: "sbld2445@gmail.com",
            subject: `New Message from ${input.name}`,
            text: `Name: ${input.name}\nEmail: ${input.email}\n\nMessage:\n${input.message}`,
            reply_to: input.email,
          });
        } catch (emailError) {
          console.error("Failed to send email:", emailError);
          // We still return 201 because the message was saved to DB
        }
      }

      res.status(201).json(message);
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

  app.get(api.projects.list.path, async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  async function seedProjects() {
    const existing = await storage.getProjects();
    if (existing.length === 0) {
      const demoProjects = [
        {
          title: "Modern E-commerce",
          description: "A high-performance online store with a minimalist design.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
          category: "Web Development",
          link: "#"
        },
        {
          title: "Brand Identity",
          description: "Complete visual branding for a sustainable fashion label.",
          image: "https://images.unsplash.com/photo-1523289338742-9fe5386862ad?w=800&q=80",
          category: "Graphic Design",
          link: "#"
        },
        {
          title: "Mobile App UI",
          description: "Intuitive user interface for a fitness tracking application.",
          image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80",
          category: "UI/UX Design",
          link: "#"
        }
      ];
      for (const p of demoProjects) {
        await storage.createProject(p);
      }
    }
  }

  seedProjects().catch(console.error);

  return httpServer;
}
