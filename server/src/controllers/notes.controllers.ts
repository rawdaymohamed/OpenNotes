import type { Request, Response } from "express";
export const getNotes = (req: Request, res: Response) => {
  res.status(200).json({ message: "You got 20 notes" });
};
export const getNote = (req: Request, res: Response) => {
  res.status(200).json({ message: "You got 1 note" });
};

export const createNote = (req: Request, res: Response) => {
  res.status(201).json({ message: "1 Note created successfully" });
};
export const updateNote = (req: Request, res: Response) => {
  res.status(200).json({ message: "Note updatedd successfully" });
};
export const deleteNote = (req: Request, res: Response) => {
  res.status(200).json({ message: "Note deleted successfully" });
};
