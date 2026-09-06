import {
  createNoteSchema,
  updateNoteSchema,
} from "./../schemas/notes.schema.js";
import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNote,
  getNotes,
  updateNote,
} from "../controllers/notes.controllers.js";
import { validateBody } from "../middleware/validation.middleware.js";
const router = Router();
router.get("/", getNotes);
router.post("/", validateBody(createNoteSchema), createNote);
router.get("/:id", getNote);
router.put("/:id", validateBody(updateNoteSchema), updateNote);
router.delete("/:id", deleteNote);
export default router;
