import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema({
  name: String,
  phone: String,
  message: String,
  status: {
    type: String,
    default: "new", // 👈 IMPORTANT
  },
});

// 👇 IMPORTANT: FORCE correct collection name
export default mongoose.models.Lead ||
  mongoose.model("Lead", LeadSchema, "leads");