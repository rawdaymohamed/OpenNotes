import type { Request, Response } from "express";
import Note from "../models/Note.model.js";
import mongoose from "mongoose";
export const getNotes = async (req: Request, res: Response) => {
  try {
    const notes = await Note.find();
    return res
      .status(200)
      .json({ message: "Notes retrieved successfully", notes });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const getNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id))
      return res.status(400).json({ message: "Invalid note id" });
    const note = await Note.findById(id);
    if (!note)
      return res.status(404).json({ message: "Note with this id not found" });
    return res
      .status(200)
      .json({ message: "Note retrieved successfully", note });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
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
