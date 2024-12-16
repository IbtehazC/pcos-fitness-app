import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Divider,
  IconButton,
  Alert,
  Grid,
} from '@mui/material';
import {
  PlayArrow,
  Refresh,
  BookmarkBorder,
  Schedule,
  FitnessCenter,
  CheckCircleOutline,
} from '@mui/icons-material';
import { Workout } from '../../types';
import { exerciseDatabase } from '../../data/exercises';

interface GeneratedWorkoutProps {
  workout: Omit<Workout, 'id' | 'userId' | 'createdAt'>;
  onGenerateNew: () => void;
  onStartWorkout?: () => void;
  onSaveWorkout?: () => void;
}

export const GeneratedWorkout = ({ 
  workout, 
  onGenerateNew, 
  onStartWorkout,
  onSaveWorkout 
}: GeneratedWorkoutProps) => {
  const [savedWorkout, setSavedWorkout] = useState(false);

  const handleSaveWorkout = () => {
    setSavedWorkout(true);
    onSaveWorkout?.();
  };

  const getDifficultyLabel = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Beginner';
      case 2: return 'Intermediate';
      case 3: return 'Advanced';
      default: return 'Beginner';
    }
  };

  const getDifficultyColor = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'success';
      case 2: return 'warning';
      case 3: return 'error';
      default: return 'success';
    }
  };

  const totalSets = workout.exercises.reduce((total, ex) => total + ex.sets, 0);
  const avgRestTime = Math.round(
    workout.exercises.reduce((total, ex) => total + ex.restTime, 0) / workout.exercises.length
  );

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
            <Box>
              <Typography variant="h4" gutterBottom>
                {workout.name}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                <Chip 
                  label={`${workout.totalDuration} min`} 
                  icon={<Schedule />}
                  color="primary"
                />
                <Chip 
                  label={getDifficultyLabel(workout.difficulty)} 
                  color={getDifficultyColor(workout.difficulty) as any}
                />
                <Chip 
                  label={`${workout.exercises.length} exercises`} 
                  variant="outlined"
                />
                <Chip 
                  label={`${totalSets} sets total`} 
                  variant="outlined"
                />
              </Box>
            </Box>
            <IconButton 
              onClick={onGenerateNew}
              color="primary"
              size="large"
            >
              <Refresh />
            </IconButton>
          </Box>

          {workout.notes && (
            <Alert severity="info" sx={{ mb: 3 }}>
              {workout.notes}
            </Alert>
          )}

          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom>
                Workout Exercises
              </Typography>
              <List>
                {workout.exercises.map((workoutEx, index) => {
                  const exercise = exerciseDatabase.find(ex => ex.id === workoutEx.exerciseId);
                  if (!exercise) return null;

                  return (
                    <Box key={workoutEx.exerciseId}>
                      <ListItem
                        sx={{
                          bgcolor: 'background.paper',
                          borderRadius: 2,
                          mb: 1,
                          border: '1px solid',
                          borderColor: 'divider',
                        }}
                      >
                        <ListItemIcon>
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: '50%',
                              bgcolor: 'primary.main',
                              color: 'primary.contrastText',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 'bold',
                            }}
                          >
                            {index + 1}
                          </Box>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                              <Typography variant="h6" component="span">
                                {exercise.name}
                              </Typography>
                              <Chip 
                                size="small" 
                                label={exercise.movementPattern}
                                variant="outlined"
                              />
                            </Box>
                          }
                          secondary={
                            <Box sx={{ mt: 1 }}>
                              <Box sx={{ display: 'flex', gap: 3, mb: 1, flexWrap: 'wrap' }}>
                                <Typography variant="body2">
                                  <strong>{workoutEx.sets} sets × {workoutEx.reps} reps</strong>
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                  Rest: {workoutEx.restTime}s
                                </Typography>
                                {exercise.equipment.length > 0 && (
                                  <Typography variant="body2" color="text.secondary">
                                    Equipment: {exercise.equipment.join(', ')}
                                  </Typography>
                                )}
                              </Box>
                              <Typography variant="body2" color="text.secondary">
                                {exercise.instructions[0]}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                    </Box>
                  );
                })}
              </List>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card variant="outlined" sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Workout Summary
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Duration:</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {workout.totalDuration} minutes
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Exercises:</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {workout.exercises.length}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Total Sets:</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {totalSets}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">Avg Rest:</Typography>
                      <Typography variant="body2" fontWeight="bold">
                        {avgRestTime}s
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PlayArrow />}
                  onClick={onStartWorkout}
                  fullWidth
                >
                  Start Workout
                </Button>
                
                <Button
                  variant="outlined"
                  startIcon={savedWorkout ? <CheckCircleOutline /> : <BookmarkBorder />}
                  onClick={handleSaveWorkout}
                  disabled={savedWorkout}
                  fullWidth
                >
                  {savedWorkout ? 'Saved!' : 'Save Workout'}
                </Button>
                
                <Button
                  variant="text"
                  startIcon={<Refresh />}
                  onClick={onGenerateNew}
                  fullWidth
                >
                  Generate Different Workout
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};