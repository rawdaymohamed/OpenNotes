import type { Request, Response } from "express";
import Note, { NoteType } from "../models/Note.model.js";
import mongoose from "mongoose";
export const getNotes = async (req: Request, res: Response) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    return res
      .status(200)
      .json({ message: "Notes retrieved successfully", notes });
  } catch (error) {
    console.error("error in getNotes controller", error);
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
    console.error("error in getNote controller", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createNote = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    const newNote = new Note({
      title,
      content,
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
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const noteToUpdate = await Note.findById(id);
    if (!noteToUpdate)
      return res.status(404).json({ message: "Note not found" });
    const updatedNote: NoteType | null = await Note.findByIdAndUpdate(
      id,
      { title, content },
      { returnDocument: "after" },
    );
    return res.status(201).json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (error: unknown) {
    console.error("Error updating note:", error);

    return res.status(500).json({
      message: "Failed to update note",
    });
  }
};
export const deleteNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id))
      return res.status(400).json({ message: "Invalid note id" });
    const noteToDelete = await Note.findById(id);
    if (!noteToDelete)
      return res.status(404).json({ message: "Note not found" });
    const deletedNote: NoteType | null = await Note.findByIdAndDelete(id);
    return res
      .status(200)
      .json({ message: `Note with id ${deletedNote?._id} deleted` });
  } catch (error) {
    console.error("deleteNote controller error", error);
    return res.status(500).json({ message: "Failed to delete note" });
  }
};
