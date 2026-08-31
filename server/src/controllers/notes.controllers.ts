import type { Request, Response } from "express";
import Note from "../models/Note.model.js";
export const getNotes = async (req: Request, res: Response) => {
  return res.status(200).json({ message: "You got 20 notes" });
};
export const getNote = async (req: Request, res: Response) => {
  return res.status(200).json({ message: "You got 1 note" });
};

export const createNote = async (req: Request, res: Response) => {
  try {
    const newNote = new Note({
      title: "Hello",
      content: "Hey",
    });

    const savedNote = await newNote.save();

    return res.status(201).json({
      message: "Note created successfully",
      note: savedNote,
    });
  } catch (error: unknown) {
    console.error("Error creating note:", error);

    return res.status(500).json({
      message: "Failed to create note",
    });
  }
};
export const updateNote = async (req: Request, res: Response) => {
  return res.status(200).json({ message: "Note updatedd successfully" });
};
export const deleteNote = async (req: Request, res: Response) => {
  return res.status(200).json({ message: "Note deleted successfully" });
};
