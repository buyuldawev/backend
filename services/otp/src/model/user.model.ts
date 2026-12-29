import { Schema, model, type InferSchemaType } from "mongoose";

const userSchema = new Schema({
  phone_number: {
    type: String,
    trim: true,
    sparse: true,
    unique: true
  },
  pid: {
    type: String,
    trim: true,
    sparse: true,
    unique: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    sparse: true,
    unique: true
  }
}, {
  timestamps: true,
  versionKey: false
});

export type User = InferSchemaType<typeof userSchema>;

export const UserModel = model("User", userSchema);