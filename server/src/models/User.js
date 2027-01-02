import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true, 
      trim: true 
    },
    passwordHash: { 
      type: String, 
      required: true 
    },
    role: { 
      type: String, 
      enum: ["reader", "author", "admin"], 
      default: "author" 
    },
    about: {
      type: String, default: "",
      maxLength: 500
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
