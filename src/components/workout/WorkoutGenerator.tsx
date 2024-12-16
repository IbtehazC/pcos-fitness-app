import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Chip,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import { AutoAwesome, Schedule, FitnessCenter } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { WorkoutService } from '../../services/workoutService';
import { Workout } from '../../types';
import { GeneratedWorkout } from './GeneratedWorkout';

export const WorkoutGenerator = () => {
  const { userProfile } = useAuth();
  const [duration, setDuration] = useState(30);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [focusAreas, setFocusAreas] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedWorkout, setGeneratedWorkout] = useState<Omit<Workout, 'id' | 'userId' | 'createdAt'> | null>(null);

  const availableEquipment = [
    'dumbbells',
    'resistance band',
    'kettlebell',
    'medicine ball',
    'pull-up bar',
    'yoga mat'
  ];

  const availableFocusAreas = [
    'lower body',
    'upper body',
    'core',
    'cardio',
    'flexibility',
    'full body'
  ];

  const handleEquipmentChange = (equipmentItem: string) => {
    setEquipment(prev => 
      prev.includes(equipmentItem) 
        ? prev.filter(e => e !== equipmentItem)
        : [...prev, equipmentItem]
    );
  };

  const handleFocusAreaChange = (focusArea: string) => {
    setFocusAreas(prev => 
      prev.includes(focusArea) 
        ? prev.filter(f => f !== focusArea)
        : [...prev, focusArea]
    );
  };

  const generateWorkout = async () => {
    if (!userProfile) {
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulate API delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const workout = WorkoutService.generateWorkout({
        userProfile,
        duration,
        equipment,
        focusAreas
      });
      
      setGeneratedWorkout(workout);
    } catch (error) {
      console.error('Error generating workout:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const resetGenerator = () => {
    setGeneratedWorkout(null);
  };

  if (generatedWorkout) {
    return (
      <GeneratedWorkout 
        workout={generatedWorkout} 
        onGenerateNew={resetGenerator}
      />
    );
  }

  return (
    <Card sx={{ maxWidth: 800, mx: 'auto' }}>
      <CardContent>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <AutoAwesome sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            PCOS Workout Generator
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Generate a personalized workout based on your PCOS needs and preferences
          </Typography>
        </Box>

        {userProfile && (
          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              Workouts are customized for your {userProfile.fitnessExperience} fitness level and 
              selected goals: {userProfile.goals.slice(0, 2).join(', ')}
              {userProfile.goals.length > 2 && ` and ${userProfile.goals.length - 2} more`}
            </Typography>
          </Alert>
        )}

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Schedule /> Workout Duration
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                How long would you like to work out?
              </Typography>
              <Slider
                value={duration}
                onChange={(_, value) => setDuration(value as number)}
                min={15}
                max={60}
                step={5}
                marks={[
                  { value: 15, label: '15min' },
                  { value: 30, label: '30min' },
                  { value: 45, label: '45min' },
                  { value: 60, label: '60min' }
                ]}
                valueLabelDisplay="on"
                valueLabelFormat={(value) => `${value} min`}
              />
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <FitnessCenter /> Available Equipment
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Select the equipment you have available (leave empty for bodyweight exercises)
              </Typography>
              <FormGroup>
                <Grid container spacing={1}>
                  {availableEquipment.map((equipmentItem) => (
                    <Grid item xs={12} sm={6} key={equipmentItem}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={equipment.includes(equipmentItem)}
                            onChange={() => handleEquipmentChange(equipmentItem)}
                          />
                        }
                        label={equipmentItem.charAt(0).toUpperCase() + equipmentItem.slice(1)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </FormGroup>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Focus Areas
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                What would you like to focus on today? (optional)
              </Typography>
              <FormGroup>
                <Grid container spacing={1}>
                  {availableFocusAreas.map((focusArea) => (
                    <Grid item xs={12} sm={6} key={focusArea}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={focusAreas.includes(focusArea)}
                            onChange={() => handleFocusAreaChange(focusArea)}
                          />
                        }
                        label={focusArea.charAt(0).toUpperCase() + focusArea.slice(1)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </FormGroup>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Your Selections
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2">Duration:</Typography>
                <Chip label={`${duration} minutes`} color="primary" />
              </Box>
              
              {equipment.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2">Equipment:</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                    {equipment.map((item) => (
                      <Chip key={item} label={item} size="small" color="secondary" />
                    ))}
                  </Box>
                </Box>
              )}

              {focusAreas.length > 0 && (
                <Box>
                  <Typography variant="subtitle2">Focus Areas:</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                    {focusAreas.map((area) => (
                      <Chip key={area} label={area} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            onClick={generateWorkout}
            disabled={isGenerating || !userProfile}
            startIcon={isGenerating ? <CircularProgress size={20} /> : <AutoAwesome />}
            sx={{ minWidth: 200 }}
          >
            {isGenerating ? 'Generating...' : 'Generate My Workout'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};