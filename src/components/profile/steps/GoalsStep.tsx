import {
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Chip,
  Grid,
  Card,
  CardContent,
} from '@mui/material';

interface GoalsStepProps {
  data: {
    goals: string[];
  };
  onUpdate: (data: any) => void;
}

export const GoalsStep = ({ data, onUpdate }: GoalsStepProps) => {
  const handleGoalChange = (goal: string, checked: boolean) => {
    const updated = checked
      ? [...data.goals, goal]
      : data.goals.filter(g => g !== goal);
    onUpdate({ goals: updated });
  };

  const healthGoals = [
    {
      category: 'Weight Management',
      goals: [
        'Lose weight sustainably',
        'Maintain current weight',
        'Build lean muscle mass',
        'Improve body composition',
      ]
    },
    {
      category: 'PCOS Symptoms',
      goals: [
        'Regulate menstrual cycle',
        'Reduce insulin resistance',
        'Manage mood swings',
        'Improve energy levels',
        'Reduce inflammation',
      ]
    },
    {
      category: 'Fitness & Wellness',
      goals: [
        'Increase daily activity',
        'Build strength and endurance',
        'Improve flexibility',
        'Better sleep quality',
        'Reduce stress levels',
      ]
    },
    {
      category: 'Lifestyle',
      goals: [
        'Develop healthy eating habits',
        'Create consistent routines',
        'Improve self-confidence',
        'Learn about PCOS management',
        'Build healthy relationships with food',
      ]
    }
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Your Health Goals
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        What would you like to achieve on your PCOS fitness journey?
      </Typography>

      <Grid container spacing={3}>
        {healthGoals.map((category) => (
          <Grid item xs={12} md={6} key={category.category}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" gutterBottom color="primary">
                  {category.category}
                </Typography>
                <FormGroup>
                  {category.goals.map((goal) => (
                    <FormControlLabel
                      key={goal}
                      control={
                        <Checkbox
                          checked={data.goals.includes(goal)}
                          onChange={(e) => handleGoalChange(goal, e.target.checked)}
                        />
                      }
                      label={goal}
                      sx={{ mb: 1 }}
                    />
                  ))}
                </FormGroup>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {data.goals.length > 0 && (
          <Grid item xs={12}>
            <Card sx={{ bgcolor: 'primary.light', color: 'primary.contrastText' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Your Selected Goals:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {data.goals.map((goal) => (
                    <Chip 
                      key={goal} 
                      label={goal} 
                      size="small" 
                      sx={{ 
                        bgcolor: 'primary.dark',
                        color: 'primary.contrastText',
                        '&:hover': {
                          bgcolor: 'primary.main'
                        }
                      }} 
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};