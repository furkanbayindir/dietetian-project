import mongoose, { Document, Schema } from 'mongoose';

export interface IMeal {
  name: string;
  description?: string;
  calories: number;
  portion?: string;
  protein?: number;
  carbs?: number;
  fat?: number;
  ingredients: string[];
  allergens: string[];
  rating?: number; // 1-5 arası puanlama
  imageUrl?: string;
  day?: string;
  mealType?: string;
}

export interface IMenu extends Document {
  dietitianId: mongoose.Types.ObjectId;
  dietitianName?: string;
  weekStartDate: Date;
  meals: {
    monday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    tuesday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    wednesday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    thursday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    friday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    saturday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
    sunday: {
      breakfast?: IMeal[];
      lunch?: IMeal[];
      dinner?: IMeal[];
      snacks?: IMeal[];
    };
  };
  createdAt: Date;
  updatedAt: Date;
}

const MealSchema = new Schema({
  name: { type: String, required: true },
  description: String,
  calories: { type: Number, required: true },
  portion: String,
  protein: Number,
  carbs: Number,
  fat: Number,
  ingredients: [String],
  allergens: [String],
  rating: { type: Number, min: 0, max: 5 },
  imageUrl: String,
  day: String,
  mealType: String,
});

const DayMenuSchema = new Schema({
  breakfast: [MealSchema],
  lunch: [MealSchema],
  dinner: [MealSchema],
  snacks: [MealSchema],
});

const MenuSchema = new Schema<IMenu>(
  {
    dietitianId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dietitianName: String,
    weekStartDate: {
      type: Date,
      required: true,
    },
    meals: {
      monday: DayMenuSchema,
      tuesday: DayMenuSchema,
      wednesday: DayMenuSchema,
      thursday: DayMenuSchema,
      friday: DayMenuSchema,
      saturday: DayMenuSchema,
      sunday: DayMenuSchema,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Menu || mongoose.model<IMenu>('Menu', MenuSchema);

