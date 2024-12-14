import { Exercise } from '../types';

export const exerciseDatabase: Exercise[] = [
  // SQUAT PATTERN EXERCISES
  {
    id: 'squat-1',
    name: 'Bodyweight Squat',
    movementPattern: 'squat',
    difficulty: 1,
    reps: 12,
    sets: 3,
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body by bending at hips and knees',
      'Keep chest up and knees aligned over toes',
      'Lower until thighs are parallel to ground',
      'Push through heels to return to starting position'
    ],
    equipment: [],
    targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'core'],
    adaptations: ['Chair-assisted squat for beginners', 'Single-leg squat for advanced']
  },
  {
    id: 'squat-2',
    name: 'Goblet Squat',
    movementPattern: 'squat',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Hold a dumbbell or kettlebell at chest level',
      'Stand with feet slightly wider than shoulder-width',
      'Squat down keeping the weight close to your body',
      'Drive through heels to return to standing'
    ],
    equipment: ['dumbbell', 'kettlebell'],
    targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'core', 'shoulders'],
    adaptations: ['Use lighter weight or water bottle', 'Add pause at bottom for difficulty']
  },
  {
    id: 'squat-3',
    name: 'Jump Squat',
    movementPattern: 'squat',
    difficulty: 3,
    reps: 8,
    sets: 3,
    instructions: [
      'Start in squat position',
      'Explosively jump up from the squat',
      'Land softly back into squat position',
      'Repeat immediately for continuous movement'
    ],
    equipment: [],
    targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'calves'],
    adaptations: ['Step-ups for lower impact', 'Single-leg jump squats for advanced']
  },

  // HINGE PATTERN EXERCISES
  {
    id: 'hinge-1',
    name: 'Glute Bridge',
    movementPattern: 'hinge',
    difficulty: 1,
    reps: 15,
    sets: 3,
    instructions: [
      'Lie on your back with knees bent, feet flat on floor',
      'Engage core and squeeze glutes',
      'Lift hips up creating a straight line from knees to shoulders',
      'Hold briefly at top, then lower slowly'
    ],
    equipment: [],
    targetMuscles: ['glutes', 'hamstrings', 'core'],
    adaptations: ['Single-leg bridge for difficulty', 'Add resistance band']
  },
  {
    id: 'hinge-2',
    name: 'Romanian Deadlift',
    movementPattern: 'hinge',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Stand with feet hip-width apart, holding weights',
      'Keep knees slightly bent throughout movement',
      'Hinge at hips, pushing them back',
      'Lower weights while keeping back straight',
      'Return to standing by driving hips forward'
    ],
    equipment: ['dumbbells', 'barbell'],
    targetMuscles: ['hamstrings', 'glutes', 'erector spinae'],
    adaptations: ['Use water bottles for weight', 'Single-leg RDL for balance challenge']
  },

  // PUSH PATTERN EXERCISES
  {
    id: 'push-1',
    name: 'Push-up',
    movementPattern: 'push',
    difficulty: 2,
    reps: 8,
    sets: 3,
    instructions: [
      'Start in plank position with hands under shoulders',
      'Keep body in straight line from head to toes',
      'Lower chest toward ground',
      'Push back up to starting position'
    ],
    equipment: [],
    targetMuscles: ['chest', 'shoulders', 'triceps', 'core'],
    adaptations: ['Knee push-ups for beginners', 'Incline push-ups on bench']
  },
  {
    id: 'push-2',
    name: 'Overhead Press',
    movementPattern: 'push',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Stand with feet hip-width apart',
      'Hold weights at shoulder level',
      'Press weights overhead until arms are fully extended',
      'Lower with control back to shoulders'
    ],
    equipment: ['dumbbells'],
    targetMuscles: ['shoulders', 'triceps', 'core'],
    adaptations: ['Seated press for stability', 'Single-arm press for core challenge']
  },

  // PULL PATTERN EXERCISES
  {
    id: 'pull-1',
    name: 'Bent-over Row',
    movementPattern: 'pull',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Hinge at hips with weights in hands',
      'Keep back straight and core engaged',
      'Pull weights to your ribs',
      'Squeeze shoulder blades together',
      'Lower with control'
    ],
    equipment: ['dumbbells', 'resistance band'],
    targetMuscles: ['lats', 'rhomboids', 'rear delts', 'biceps'],
    adaptations: ['Use resistance band', 'Single-arm row for stability']
  },
  {
    id: 'pull-2',
    name: 'Pull-up Assistance',
    movementPattern: 'pull',
    difficulty: 3,
    reps: 5,
    sets: 3,
    instructions: [
      'Use resistance band or assisted pull-up machine',
      'Hang from bar with arms fully extended',
      'Pull body up until chin clears bar',
      'Lower with control'
    ],
    equipment: ['pull-up bar', 'resistance band'],
    targetMuscles: ['lats', 'rhomboids', 'biceps', 'core'],
    adaptations: ['Inverted rows', 'Lat pulldowns']
  },

  // LUNGE PATTERN EXERCISES
  {
    id: 'lunge-1',
    name: 'Forward Lunge',
    movementPattern: 'lunge',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Stand with feet hip-width apart',
      'Step forward with one leg',
      'Lower hips until both knees are bent at 90 degrees',
      'Push back to starting position',
      'Repeat on other side'
    ],
    equipment: [],
    targetMuscles: ['quadriceps', 'glutes', 'hamstrings', 'calves'],
    adaptations: ['Reverse lunge for knee comfort', 'Add weights for difficulty']
  },
  {
    id: 'lunge-2',
    name: 'Lateral Lunge',
    movementPattern: 'lunge',
    difficulty: 2,
    reps: 8,
    sets: 3,
    instructions: [
      'Stand with feet together',
      'Step wide to one side',
      'Bend the leg you stepped with while keeping other leg straight',
      'Push back to center',
      'Repeat on other side'
    ],
    equipment: [],
    targetMuscles: ['quadriceps', 'glutes', 'adductors', 'abductors'],
    adaptations: ['Smaller step for beginners', 'Add weights for challenge']
  },

  // CARRY PATTERN EXERCISES
  {
    id: 'carry-1',
    name: 'Farmer\'s Walk',
    movementPattern: 'carry',
    difficulty: 2,
    duration: 30,
    sets: 3,
    instructions: [
      'Hold weights at your sides',
      'Stand tall with shoulders back',
      'Walk forward with controlled steps',
      'Keep core engaged throughout'
    ],
    equipment: ['dumbbells', 'kettlebells'],
    targetMuscles: ['traps', 'forearms', 'core', 'legs'],
    adaptations: ['Use lighter weights', 'Shorter distance for beginners']
  },

  // ROTATION PATTERN EXERCISES
  {
    id: 'rotation-1',
    name: 'Russian Twist',
    movementPattern: 'rotation',
    difficulty: 2,
    reps: 20,
    sets: 3,
    instructions: [
      'Sit with knees bent, leaning back slightly',
      'Hold weight with both hands',
      'Rotate torso from side to side',
      'Keep core engaged throughout'
    ],
    equipment: ['medicine ball', 'dumbbell'],
    targetMuscles: ['core', 'obliques'],
    adaptations: ['No weight for beginners', 'Feet elevated for difficulty']
  },
  {
    id: 'rotation-2',
    name: 'Wood Chop',
    movementPattern: 'rotation',
    difficulty: 2,
    reps: 10,
    sets: 3,
    instructions: [
      'Start with weight at one shoulder',
      'Rotate and bring weight down across body to opposite hip',
      'Control the movement in both directions',
      'Engage core throughout'
    ],
    equipment: ['medicine ball', 'dumbbell', 'cable machine'],
    targetMuscles: ['core', 'obliques', 'shoulders'],
    adaptations: ['Use resistance band', 'Lighter weight for beginners']
  }
];

export const getExercisesByPattern = (pattern: Exercise['movementPattern']): Exercise[] => {
  return exerciseDatabase.filter(exercise => exercise.movementPattern === pattern);
};

export const getExercisesByDifficulty = (difficulty: number): Exercise[] => {
  return exerciseDatabase.filter(exercise => exercise.difficulty === difficulty);
};

export const getExerciseById = (id: string): Exercise | undefined => {
  return exerciseDatabase.find(exercise => exercise.id === id);
};

export const getRandomExercises = (count: number, pattern?: Exercise['movementPattern']): Exercise[] => {
  const pool = pattern ? getExercisesByPattern(pattern) : exerciseDatabase;
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};