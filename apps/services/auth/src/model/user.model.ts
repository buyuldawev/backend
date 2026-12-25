import { Schema, model, type InferSchemaType } from "mongoose";

const userSchema = new Schema({
  full_name: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

export type User = InferSchemaType<typeof userSchema>;

export const UserModel = model("User", userSchema);