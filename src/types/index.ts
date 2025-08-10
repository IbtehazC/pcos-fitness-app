export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  uid: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  goals: string[];
  pcosSymptoms: string[];
  medicalHistory: string[];
  dietaryRestrictions: string[];
  fitnessExperience: 'beginner' | 'intermediate' | 'advanced';
  targetWeight?: number;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  movementPattern: 'squat' | 'hinge' | 'push' | 'pull' | 'lunge' | 'carry' | 'rotation';
  difficulty: 1 | 2 | 3 | 4 | 5;
  duration?: number; // in seconds
  reps?: number;
  sets?: number;
  instructions: string[];
  imageUrl?: string;
  videoUrl?: string;
  equipment: string[];
  targetMuscles: string[];
  adaptations: string[];
}

export interface Workout {
  id: string;
  userId: string;
  name: string;
  exercises: WorkoutExercise[];
  totalDuration: number; // in minutes
  difficulty: number;
  createdAt: Date;
  completedAt?: Date;
  notes?: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  restTime: number;
  completed: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number; // per 100g
  protein: number; // per 100g
  carbs: number; // per 100g
  fat: number; // per 100g
  fiber: number; // per 100g
  pcosRating: 'excellent' | 'good' | 'moderate' | 'avoid';
  category: string;
  benefits?: string[];
}

export interface FoodLog {
  id: string;
  userId: string;
  date: Date;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  notes?: string;
}

export interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foods: FoodEntry[];
  time: Date;
}

export interface FoodEntry {
  foodId: string;
  quantity: number; // in grams
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface ProgressLog {
  id: string;
  userId: string;
  type: 'weight' | 'measurements' | 'photos' | 'symptoms';
  value?: number;
  measurements?: {
    waist?: number;
    hips?: number;
    chest?: number;
    arms?: number;
    thighs?: number;
  };
  photos?: string[];
  symptoms?: string[];
  date: Date;
  notes?: string;
}