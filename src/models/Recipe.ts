import mongoose, { Document, Schema } from 'mongoose';

export interface IRecipe extends Document {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number; // dakika cinsinden
  cookTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[]; // ['vegan', 'gluten-free', 'breakfast', etc.]
  allergens: string[];
  imageUrl?: string;
  authorId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const RecipeSchema = new Schema<IRecipe>(
  {
    title: {
      type: String,
      required: [true, 'Tarif başlığı zorunludur'],
    },
    description: {
      type: String,
      required: true,
    },
    ingredients: {
      type: [String],
      required: true,
    },
    instructions: {
      type: [String],
      required: true,
    },
    prepTime: {
      type: Number,
      required: true,
    },
    cookTime: {
      type: Number,
      required: true,
    },
    servings: {
      type: Number,
      required: true,
    },
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    tags: [String],
    allergens: [String],
    imageUrl: String,
    authorId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Arama için index
RecipeSchema.index({ title: 'text', description: 'text', tags: 'text' });

export default mongoose.models.Recipe || mongoose.model<IRecipe>('Recipe', RecipeSchema);

