import mongoose, { Schema } from "mongoose";
const noteSchema = new Schema({
  title: String, // String is shorthand for {type: String}
  content: String,
});
const Note = mongoose.model("Note", noteSchema);
export default Note;
