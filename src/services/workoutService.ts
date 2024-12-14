import { Exercise, Workout, WorkoutExercise, UserProfile } from '../types';
import { exerciseDatabase, getExercisesByPattern, getExercisesByDifficulty } from '../data/exercises';

interface WorkoutParameters {
  userProfile: UserProfile;
  duration: number; // in minutes
  equipment?: string[];
  focusAreas?: string[];
}

export class WorkoutService {
  private static readonly MOVEMENT_PATTERNS = [
    'squat', 'hinge', 'push', 'pull', 'lunge', 'carry', 'rotation'
  ] as const;

  static generateWorkout(params: WorkoutParameters): Omit<Workout, 'id' | 'userId' | 'createdAt'> {
    const { userProfile, duration, equipment = [], focusAreas = [] } = params;
    
    // Determine difficulty based on fitness experience
    const baseDifficulty = this.getDifficultyFromExperience(userProfile.fitnessExperience);
    
    // Calculate number of exercises based on duration
    const exerciseCount = Math.floor(duration / 4); // ~4 minutes per exercise including rest
    
    // Select exercises using movement pattern distribution
    const selectedExercises = this.selectBalancedExercises(
      exerciseCount,
      baseDifficulty,
      equipment,
      focusAreas,
      userProfile
    );

    // Convert to workout exercises with sets/reps based on goals
    const workoutExercises = selectedExercises.map(exercise => 
      this.createWorkoutExercise(exercise, userProfile)
    );

    return {
      name: this.generateWorkoutName(userProfile, focusAreas),
      exercises: workoutExercises,
      totalDuration: duration,
      difficulty: baseDifficulty,
      notes: this.generateWorkoutNotes(userProfile, focusAreas)
    };
  }

  private static getDifficultyFromExperience(experience: UserProfile['fitnessExperience']): number {
    switch (experience) {
      case 'beginner': return 1;
      case 'intermediate': return 2;
      case 'advanced': return 3;
      default: return 1;
    }
  }

  private static selectBalancedExercises(
    count: number,
    difficulty: number,
    equipment: string[],
    focusAreas: string[],
    userProfile: UserProfile
  ): Exercise[] {
    const selected: Exercise[] = [];
    const patternsUsed: Set<string> = new Set();

    // Filter exercises by difficulty and equipment
    let availableExercises = exerciseDatabase.filter(exercise => {
      const difficultyMatch = exercise.difficulty <= difficulty;
      const equipmentMatch = equipment.length === 0 || 
        exercise.equipment.length === 0 || 
        exercise.equipment.some(eq => equipment.includes(eq));
      return difficultyMatch && equipmentMatch;
    });

    // Prioritize exercises for PCOS management
    if (userProfile.pcosSymptoms.includes('Weight gain/difficulty losing weight')) {
      // Prefer compound movements and metabolic exercises
      availableExercises = this.prioritizeMetabolicExercises(availableExercises);
    }

    // Ensure movement pattern variety
    const patternsToInclude = [...this.MOVEMENT_PATTERNS];
    
    // Add focus area bias
    if (focusAreas.includes('lower body')) {
      patternsToInclude.unshift('squat', 'lunge', 'hinge');
    }
    if (focusAreas.includes('upper body')) {
      patternsToInclude.unshift('push', 'pull');
    }
    if (focusAreas.includes('core')) {
      patternsToInclude.push('rotation', 'carry');
    }

    // Select exercises with pattern variety
    for (const pattern of patternsToInclude) {
      if (selected.length >= count) break;
      
      const patternExercises = availableExercises.filter(ex => 
        ex.movementPattern === pattern && !selected.includes(ex)
      );
      
      if (patternExercises.length > 0) {
        const randomExercise = patternExercises[Math.floor(Math.random() * patternExercises.length)];
        selected.push(randomExercise);
        patternsUsed.add(pattern);
      }
    }

    // Fill remaining slots with any available exercises
    while (selected.length < count && availableExercises.length > selected.length) {
      const remaining = availableExercises.filter(ex => !selected.includes(ex));
      if (remaining.length === 0) break;
      
      const randomExercise = remaining[Math.floor(Math.random() * remaining.length)];
      selected.push(randomExercise);
    }

    return selected;
  }

  private static prioritizeMetabolicExercises(exercises: Exercise[]): Exercise[] {
    // Metabolic exercises for PCOS weight management
    const metabolicPatterns = ['squat', 'lunge', 'push', 'pull'];
    const metabolic = exercises.filter(ex => metabolicPatterns.includes(ex.movementPattern));
    const others = exercises.filter(ex => !metabolicPatterns.includes(ex.movementPattern));
    
    return [...metabolic, ...others];
  }

  private static createWorkoutExercise(exercise: Exercise, userProfile: UserProfile): WorkoutExercise {
    // Adjust sets and reps based on user goals and experience
    let sets = exercise.sets || 3;
    let reps = exercise.reps || 10;
    let duration = exercise.duration;
    
    // PCOS-specific adjustments
    if (userProfile.goals.includes('Build lean muscle mass')) {
      sets = Math.min(sets + 1, 4);
      reps = Math.max(reps - 2, 6);
    }
    
    if (userProfile.goals.includes('Improve energy levels')) {
      // Shorter, more frequent sets
      sets = Math.max(sets, 3);
      reps = Math.min(reps, 12);
    }

    // Experience level adjustments
    if (userProfile.fitnessExperience === 'beginner') {
      sets = Math.max(2, sets - 1);
      reps = Math.max(8, reps - 2);
    }

    return {
      exerciseId: exercise.id,
      sets,
      reps,
      duration,
      weight: 0, // User will input
      restTime: this.calculateRestTime(exercise, userProfile),
      completed: false
    };
  }

  private static calculateRestTime(exercise: Exercise, userProfile: UserProfile): number {
    // Base rest time on exercise difficulty and user experience
    let baseRest = 60; // seconds
    
    if (exercise.difficulty >= 3) baseRest = 90;
    if (exercise.movementPattern === 'carry' || exercise.duration) baseRest = 45;
    
    // PCOS adjustments - adequate rest for hormone regulation
    if (userProfile.pcosSymptoms.includes('Fatigue')) {
      baseRest += 15;
    }
    
    return baseRest;
  }

  private static generateWorkoutName(userProfile: UserProfile, focusAreas: string[]): string {
    const names = [
      'PCOS Power Session',
      'Hormone Balance Workout',
      'Metabolic Boost Circuit',
      'Strength & Energy Builder',
      'Full Body PCOS Flow'
    ];

    if (focusAreas.includes('lower body')) {
      return 'Lower Body PCOS Strength';
    }
    if (focusAreas.includes('upper body')) {
      return 'Upper Body Power';
    }
    if (focusAreas.includes('cardio')) {
      return 'PCOS Cardio Circuit';
    }

    return names[Math.floor(Math.random() * names.length)];
  }

  private static generateWorkoutNotes(userProfile: UserProfile, focusAreas: string[]): string {
    let notes = 'Remember to listen to your body and modify as needed. ';
    
    if (userProfile.pcosSymptoms.includes('Fatigue')) {
      notes += 'Take extra rest between sets if feeling fatigued. ';
    }
    
    if (userProfile.pcosSymptoms.includes('Mood changes/depression')) {
      notes += 'Focus on form and celebrate each completed set! ';
    }
    
    notes += 'Stay hydrated throughout your workout.';
    
    return notes;
  }

  static getMovementPatterns() {
    return this.MOVEMENT_PATTERNS;
  }

  static getExercisesByPatternAndDifficulty(pattern: Exercise['movementPattern'], difficulty: number) {
    return exerciseDatabase.filter(ex => 
      ex.movementPattern === pattern && ex.difficulty <= difficulty
    );
  }
}