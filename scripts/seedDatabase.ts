import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, writeBatch } from 'firebase/firestore';
import { exerciseDatabase } from '../src/data/exercises';

// This would use your actual Firebase config
const firebaseConfig = {
  // Add your Firebase config here
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export async function seedExerciseDatabase() {
  console.log('🌱 Starting database seed...');
  
  try {
    const batch = writeBatch(db);
    
    // Seed exercises
    console.log(`📝 Adding ${exerciseDatabase.length} exercises...`);
    exerciseDatabase.forEach((exercise) => {
      const exerciseRef = doc(collection(db, 'exercises'), exercise.id);
      batch.set(exerciseRef, {
        ...exercise,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
    
    // Add PCOS-friendly food database
    const pcosFood = [
      {
        id: 'avocado',
        name: 'Avocado',
        calories: 160,
        protein: 2,
        carbs: 9,
        fat: 15,
        fiber: 7,
        pcosRating: 'excellent',
        category: 'healthy fats',
        benefits: ['Reduces inflammation', 'Supports hormone production', 'High in fiber']
      },
      {
        id: 'salmon',
        name: 'Salmon (100g)',
        calories: 206,
        protein: 22,
        carbs: 0,
        fat: 12,
        fiber: 0,
        pcosRating: 'excellent',
        category: 'protein',
        benefits: ['Omega-3 fatty acids', 'Anti-inflammatory', 'High protein']
      },
      {
        id: 'spinach',
        name: 'Spinach (100g)',
        calories: 23,
        protein: 3,
        carbs: 4,
        fat: 0,
        fiber: 2,
        pcosRating: 'excellent',
        category: 'vegetables',
        benefits: ['High in folate', 'Low glycemic index', 'Rich in antioxidants']
      },
      {
        id: 'quinoa',
        name: 'Quinoa (cooked, 100g)',
        calories: 120,
        protein: 4,
        carbs: 22,
        fat: 2,
        fiber: 3,
        pcosRating: 'good',
        category: 'grains',
        benefits: ['Complete protein', 'Low glycemic index', 'High in fiber']
      },
      {
        id: 'blueberries',
        name: 'Blueberries (100g)',
        calories: 57,
        protein: 1,
        carbs: 14,
        fat: 0,
        fiber: 2,
        pcosRating: 'good',
        category: 'fruits',
        benefits: ['Antioxidants', 'Anti-inflammatory', 'Low sugar impact']
      },
    ];
    
    console.log(`🥗 Adding ${pcosFood.length} PCOS-friendly foods...`);
    pcosFood.forEach((food) => {
      const foodRef = doc(collection(db, 'foods'), food.id);
      batch.set(foodRef, {
        ...food,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
    
    // Commit the batch
    await batch.commit();
    console.log('✅ Database seeded successfully!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Add app metadata
export async function addAppMetadata() {
  try {
    await setDoc(doc(db, 'app', 'metadata'), {
      version: '1.0.0',
      exerciseCount: exerciseDatabase.length,
      movementPatterns: 7,
      lastUpdated: new Date(),
      features: [
        'PCOS-specific workout generation',
        'Seven movement patterns',
        'Personalized nutrition tracking',
        'Progress monitoring',
        'AI health coaching'
      ]
    });
    
    console.log('✅ App metadata added!');
  } catch (error) {
    console.error('❌ Error adding app metadata:', error);
  }
}

// Run if called directly
if (require.main === module) {
  seedExerciseDatabase()
    .then(() => addAppMetadata())
    .then(() => {
      console.log('🎉 All done! Database is ready for PCOS Fitness App');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Seeding failed:', error);
      process.exit(1);
    });
}