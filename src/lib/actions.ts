"use server";

import { prisma } from "./prisma";
import { revalidatePath } from "next/cache";
import { Lead, Appointment, Project } from "@prisma/client";

export async function createLead(data: { name: string; email: string; message: string }) {
  try {
    const lead = await prisma.lead.create({
      data,
    });
    return { success: true, lead };
  } catch (error) {
    console.error("Failed to create lead:", error);
    return { success: false, error: "Failed to create lead" };
  }
}

export async function createAppointment(data: { name: string; email: string; date: Date; message?: string }) {
  try {
    const appointment = await prisma.appointment.create({
      data,
    });
    return { success: true, appointment };
  } catch (error) {
    console.error("Failed to create appointment:", error);
    return { success: false, error: "Failed to create appointment" };
  }
}

export async function getLeads(): Promise<Lead[]> {
  return await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getAppointments(): Promise<Appointment[]> {
  return await prisma.appointment.findMany({
    orderBy: { date: "asc" },
  });
}

export async function getProjects(): Promise<Project[]> {
  return await prisma.project.findMany({
    orderBy: { updatedAt: "desc" },
  });
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return await prisma.project.findUnique({
    where: { clientTrackingSlug: slug },
  });
}

export async function createProject(data: { name: string; clientTrackingSlug: string }) {
  try {
    const project = await prisma.project.create({
      data,
    });
    revalidatePath("/salem-control-room");
    return { success: true, project };
  } catch (error) {
    console.error("Failed to create project:", error);
    return { success: false, error: "Failed to create project" };
  }
}

export async function updateProject(id: string, data: Record<string, unknown>) {
  try {
    const project = await prisma.project.update({
      where: { id },
      data,
    });
    revalidatePath("/salem-control-room");
    revalidatePath(`/suivi/${project.clientTrackingSlug}`);
    return { success: true, project };
  } catch (error) {
    console.error("Failed to update project:", error);
    return { success: false, error: "Failed to update project" };
  }
}
