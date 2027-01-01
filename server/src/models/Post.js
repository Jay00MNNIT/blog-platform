import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: true, 
      trim: true, 
      maxlength: 150 
    },
    category: {
      type: String,
      enum: ["General", "Tech", "Travel", "Food", "Education"],
      default: "General"
    },
    slug: { 
      type: String, 
      required: true, 
      unique: true 
    },
    content: { 
      type: String, 
      required: true 
    },
    coverImage: { 
      type: String, 
      default: "" 
    },
    tags: [{ 
      type: String, 
      trim: true, 
      lowercase: true 
    }],
    author: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },
    status: { 
      type: String, 
      enum: ["draft", "published"], 
      default: "draft" 
    },
  },
  { timestamps: true }
);

export default mongoose.model("Post", postSchema);
