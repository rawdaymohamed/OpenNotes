import mongoose, { Schema } from "mongoose";
export interface NoteType {
  _id: mongoose.ObjectId;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
const noteSchema = new Schema<NoteType>(
  {
    title: {
      type: String,
      required: true,
      minlength: 1,
      maxlength: 40,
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
