import mongoose from "mongoose";

const { Schema } = mongoose;

const ContentBlockSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["paragraph", "heading", "image", "callout", "code"],
      required: true,
    },
    text: String,
    level: { type: Number, min: 1, max: 6 },
    url: String,
    alt: String,
    caption: String,
    variant: String,
    language: String,
  },
  { _id: false }
);

const BlogSchema = new Schema(
  {
    slug: {
      type: String,
      unique: true,
      index: true,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    excerpt: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      index: true,
    },

    thumbnail: {
      url: { type: String, required: true },
      alt: { type: String, required: true },
    },

    author: {
      name: { type: String, required: true },
      title: String,
      image: String,
      bio: String,
    },

    publishedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },

    readTime: Number,

    tags: {
      type: [String],
      index: true,
    },

    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },

    content: {
      type: [ContentBlockSchema],
      required: true,
    },

    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Text search index
BlogSchema.index({
  title: "text",
  excerpt: "text",
  tags: "text",
});

export default mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema);
