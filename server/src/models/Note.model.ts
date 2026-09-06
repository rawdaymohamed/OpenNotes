import mongoose, { Schema } from "mongoose";
export interface Note {
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
const noteSchema = new Schema<Note>(
  {
    title: {
      type: String,
      required: true,
      min: 1,
      max: 40,
    },
    content: {
      type: String,
      required: false,
    },
  },
  { timestamps: true },
);
const Note = mongoose.model("Note", noteSchema);
export default Note;
