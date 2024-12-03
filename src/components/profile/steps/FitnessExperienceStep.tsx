import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Chip,
} from '@mui/material';
import { FitnessCenter, DirectionsRun, SelfImprovement } from '@mui/icons-material';

interface FitnessExperienceStepProps {
  data: {
    fitnessExperience: 'beginner' | 'intermediate' | 'advanced';
  };
  onUpdate: (data: any) => void;
}

export const FitnessExperienceStep = ({ data, onUpdate }: FitnessExperienceStepProps) => {
  const handleExperienceChange = (experience: 'beginner' | 'intermediate' | 'advanced') => {
    onUpdate({ fitnessExperience: experience });
  };

  const experienceLevels = [
    {
      level: 'beginner' as const,
      title: 'Beginner',
      icon: <SelfImprovement sx={{ fontSize: 40 }} />,
      description: 'New to regular exercise or getting back into fitness',
      characteristics: [
        'Little to no gym experience',
        'Want to start slow and build confidence',
        'Looking for guidance and structure',
        'Focus on form and basic movements',
      ],
      workoutStyle: 'Bodyweight exercises, basic movements, shorter sessions'
    },
    {
      level: 'intermediate' as const,
      title: 'Intermediate',
      icon: <DirectionsRun sx={{ fontSize: 40 }} />,
      description: 'Some fitness experience and comfortable with basic exercises',
      characteristics: [
        '6+ months of regular exercise',
        'Comfortable with gym equipment',
        'Ready for more challenging workouts',
        'Can exercise 3-4 times per week',
      ],
      workoutStyle: 'Mix of cardio and strength, moderate intensity, varied routines'
    },
    {
      level: 'advanced' as const,
      title: 'Advanced',
      icon: <FitnessCenter sx={{ fontSize: 40 }} />,
      description: 'Experienced with fitness and ready for challenging workouts',
      characteristics: [
        '1+ years of consistent training',
        'Comfortable with complex movements',
        'Looking for performance goals',
        'Can handle high-intensity workouts',
      ],
      workoutStyle: 'Complex movements, high intensity, performance-focused training'
    }
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Fitness Experience
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Help us tailor workouts to your current fitness level
      </Typography>

      <Grid container spacing={3}>
        {experienceLevels.map((level) => (
          <Grid item xs={12} md={4} key={level.level}>
            <Card 
              variant={data.fitnessExperience === level.level ? "elevation" : "outlined"}
              sx={{ 
                height: '100%',
                bgcolor: data.fitnessExperience === level.level ? 'primary.light' : 'background.paper',
                color: data.fitnessExperience === level.level ? 'primary.contrastText' : 'text.primary',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3,
                }
              }}
            >
              <CardActionArea 
                onClick={() => handleExperienceChange(level.level)}
                sx={{ height: '100%', p: 3 }}
              >
                <CardContent sx={{ textAlign: 'center', height: '100%' }}>
                  <Box sx={{ mb: 2, color: 'primary.main' }}>
                    {level.icon}
                  </Box>
                  
                  <Typography variant="h5" gutterBottom>
                    {level.title}
                  </Typography>
                  
                  <Typography variant="body1" sx={{ mb: 3 }}>
                    {level.description}
                  </Typography>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Characteristics:
                    </Typography>
                    {level.characteristics.map((char, index) => (
                      <Typography key={index} variant="body2" sx={{ mb: 0.5, opacity: 0.9 }}>
                        • {char}
                      </Typography>
                    ))}
                  </Box>

                  <Box sx={{ 
                    bgcolor: data.fitnessExperience === level.level ? 'primary.dark' : 'primary.light', 
                    borderRadius: 2, 
                    p: 2 
                  }}>
                    <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                      Workout Style:
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      {level.workoutStyle}
                    </Typography>
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {data.fitnessExperience && (
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Chip 
            label={`Selected: ${experienceLevels.find(l => l.level === data.fitnessExperience)?.title}`}
            color="primary"
            size="large"
          />
        </Box>
      )}
    </Box>
  );
};