import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc,
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';
import { Workout, FoodLog, ProgressLog, Exercise, FoodItem } from '../types';

export class FirebaseService {
  // Workout Operations
  static async saveWorkout(userId: string, workout: Omit<Workout, 'id' | 'userId' | 'createdAt'>): Promise<string> {
    const workoutData = {
      ...workout,
      userId,
      createdAt: new Date(),
    };
    
    const docRef = await addDoc(collection(db, 'workouts'), workoutData);
    return docRef.id;
  }

  static async getUserWorkouts(userId: string, limitCount = 20): Promise<Workout[]> {
    const q = query(
      collection(db, 'workouts'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
      completedAt: doc.data().completedAt?.toDate(),
    })) as Workout[];
  }

  static async completeWorkout(workoutId: string, notes?: string): Promise<void> {
    const workoutRef = doc(db, 'workouts', workoutId);
    await updateDoc(workoutRef, {
      completedAt: new Date(),
      notes: notes || '',
    });
  }

  // Exercise Operations
  static async getExercises(): Promise<Exercise[]> {
    const snapshot = await getDocs(collection(db, 'exercises'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Exercise[];
  }

  static async getExercisesByPattern(pattern: string): Promise<Exercise[]> {
    const q = query(
      collection(db, 'exercises'),
      where('movementPattern', '==', pattern)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Exercise[];
  }

  // Food Operations
  static async getFoods(): Promise<FoodItem[]> {
    const snapshot = await getDocs(collection(db, 'foods'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FoodItem[];
  }

  static async saveFoodLog(userId: string, foodLog: Omit<FoodLog, 'id' | 'userId'>): Promise<string> {
    const foodLogData = {
      ...foodLog,
      userId,
      date: Timestamp.fromDate(foodLog.date),
    };
    
    const docRef = await addDoc(collection(db, 'foodLogs'), foodLogData);
    return docRef.id;
  }

  static async getUserFoodLogs(userId: string, startDate: Date, endDate: Date): Promise<FoodLog[]> {
    const q = query(
      collection(db, 'foodLogs'),
      where('userId', '==', userId),
      where('date', '>=', Timestamp.fromDate(startDate)),
      where('date', '<=', Timestamp.fromDate(endDate)),
      orderBy('date', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: doc.data().date.toDate(),
    })) as FoodLog[];
  }

  // Progress Operations
  static async saveProgressLog(userId: string, progressLog: Omit<ProgressLog, 'id' | 'userId'>): Promise<string> {
    const progressData = {
      ...progressLog,
      userId,
      date: Timestamp.fromDate(progressLog.date),
    };
    
    const docRef = await addDoc(collection(db, 'progressLogs'), progressData);
    return docRef.id;
  }

  static async getUserProgressLogs(userId: string, type?: string): Promise<ProgressLog[]> {
    let q;
    if (type) {
      q = query(
        collection(db, 'progressLogs'),
        where('userId', '==', userId),
        where('type', '==', type),
        orderBy('date', 'desc')
      );
    } else {
      q = query(
        collection(db, 'progressLogs'),
        where('userId', '==', userId),
        orderBy('date', 'desc')
      );
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: doc.data().date.toDate(),
    })) as ProgressLog[];
  }

  // File Upload Operations
  static async uploadProfileImage(userId: string, file: File): Promise<string> {
    const fileName = `profile_${Date.now()}.${file.name.split('.').pop()}`;
    const fileRef = ref(storage, `users/${userId}/profile/${fileName}`);
    
    await uploadBytes(fileRef, file);
    return getDownloadURL(fileRef);
  }

  static async uploadProgressPhoto(userId: string, file: File, date: Date): Promise<string> {
    const fileName = `progress_${date.getTime()}.${file.name.split('.').pop()}`;
    const fileRef = ref(storage, `users/${userId}/progress/${fileName}`);
    
    await uploadBytes(fileRef, file);
    return getDownloadURL(fileRef);
  }

  // AI Chat Operations
  static async saveChatMessage(userId: string, message: string, response: string): Promise<void> {
    await addDoc(collection(db, 'aiChats'), {
      userId,
      message,
      response,
      timestamp: new Date(),
    });
  }

  static async getUserChatHistory(userId: string, limitCount = 50): Promise<any[]> {
    const q = query(
      collection(db, 'aiChats'),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp.toDate(),
    }));
  }

  // Analytics (Optional)
  static async logUserAction(userId: string, action: string, data?: any): Promise<void> {
    await addDoc(collection(db, 'analytics'), {
      userId,
      action,
      data: data || {},
      timestamp: new Date(),
    });
  }
}