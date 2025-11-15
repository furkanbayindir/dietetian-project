import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'user' | 'dietitian';
  age?: number;
  weight?: number;
  height?: number;
  goal?: 'weight_loss' | 'muscle_gain' | 'healthy_living';
  dietaryPreferences?: string[]; // ['vegan', 'vegetarian', 'gluten-free', etc.]
  allergies?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, 'İsim zorunludur'],
    },
    email: {
      type: String,
      required: [true, 'Email zorunludur'],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Şifre zorunludur'],
    },
    role: {
      type: String,
      enum: ['user', 'dietitian'],
      default: 'user',
    },
    age: Number,
    weight: Number,
    height: Number,
    goal: {
      type: String,
      enum: ['weight_loss', 'muscle_gain', 'healthy_living'],
    },
    dietaryPreferences: [String],
    allergies: [String],
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

