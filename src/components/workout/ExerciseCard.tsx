import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Avatar,
} from '@mui/material';
import {
  ExpandMore,
  FitnessCenter,
  AccessTime,
  Repeat,
} from '@mui/icons-material';
import { Exercise } from '../../types';

interface ExerciseCardProps {
  exercise: Exercise;
  showDetails?: boolean;
  onAddToWorkout?: (exercise: Exercise) => void;
}

export const ExerciseCard = ({ exercise, showDetails = true, onAddToWorkout }: ExerciseCardProps) => {
  const getPatternColor = (pattern: Exercise['movementPattern']) => {
    const colors = {
      squat: '#FF6B9D',
      hinge: '#4ECDC4',
      push: '#45B7D1',
      pull: '#FFA07A',
      lunge: '#98D8C8',
      carry: '#F7DC6F',
      rotation: '#BB8FCE'
    };
    return colors[pattern] || '#6C63FF';
  };

  const getDifficultyLabel = (difficulty: number) => {
    switch (difficulty) {
      case 1: return 'Beginner';
      case 2: return 'Intermediate';
      case 3: return 'Advanced';
      case 4: return 'Expert';
      case 5: return 'Elite';
      default: return 'Beginner';
    }
  };

  const getPatternIcon = (pattern: Exercise['movementPattern']) => {
    // You could add specific icons for each pattern
    return <FitnessCenter />;
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="h3">
            {exercise.name}
          </Typography>
          <Avatar 
            sx={{ 
              bgcolor: getPatternColor(exercise.movementPattern),
              width: 40,
              height: 40
            }}
          >
            {getPatternIcon(exercise.movementPattern)}
          </Avatar>
        </Box>

        <Box sx={{ mb: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Chip
            label={exercise.movementPattern.charAt(0).toUpperCase() + exercise.movementPattern.slice(1)}
            color="primary"
            variant="outlined"
            size="small"
          />
          <Chip
            label={getDifficultyLabel(exercise.difficulty)}
            color={exercise.difficulty <= 2 ? 'success' : exercise.difficulty <= 3 ? 'warning' : 'error'}
            size="small"
          />
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          {exercise.sets && exercise.reps && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Repeat fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {exercise.sets} × {exercise.reps}
              </Typography>
            </Box>
          )}
          
          {exercise.duration && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTime fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {exercise.duration}s
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Target Muscles:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {exercise.targetMuscles.map((muscle) => (
              <Chip
                key={muscle}
                label={muscle}
                size="small"
                variant="outlined"
                color="secondary"
              />
            ))}
          </Box>
        </Box>

        {exercise.equipment.length > 0 && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Equipment:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {exercise.equipment.join(', ') || 'None'}
            </Typography>
          </Box>
        )}

        {showDetails && (
          <Accordion elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
            <AccordionSummary
              expandIcon={<ExpandMore />}
              aria-controls={`${exercise.id}-instructions`}
            >
              <Typography variant="subtitle2">Instructions & Adaptations</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Instructions:
                </Typography>
                <List dense>
                  {exercise.instructions.map((instruction, index) => (
                    <ListItem key={index} sx={{ py: 0, px: 0 }}>
                      <ListItemText
                        primary={`${index + 1}. ${instruction}`}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>

              {exercise.adaptations.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    Adaptations:
                  </Typography>
                  <List dense>
                    {exercise.adaptations.map((adaptation, index) => (
                      <ListItem key={index} sx={{ py: 0, px: 0 }}>
                        <ListItemText
                          primary={`• ${adaptation}`}
                          primaryTypographyProps={{ variant: 'body2', color: 'text.secondary' }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
            </AccordionDetails>
          </Accordion>
        )}
      </CardContent>

      {onAddToWorkout && (
        <CardActions>
          <Button
            size="small"
            onClick={() => onAddToWorkout(exercise)}
            variant="contained"
            fullWidth
          >
            Add to Workout
          </Button>
        </CardActions>
      )}
    </Card>
  );
};