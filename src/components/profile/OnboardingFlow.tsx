import { useState } from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  Container,
  Paper,
} from '@mui/material';
import { BasicInfoStep } from './steps/BasicInfoStep';
import { PCOSAssessmentStep } from './steps/PCOSAssessmentStep';
import { GoalsStep } from './steps/GoalsStep';
import { FitnessExperienceStep } from './steps/FitnessExperienceStep';
import { useAuth } from '../../contexts/AuthContext';
import { UserProfile } from '../../types';

const steps = [
  'Basic Information',
  'PCOS Assessment', 
  'Health Goals',
  'Fitness Experience'
];

interface OnboardingData {
  age: number;
  height: number;
  weight: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  pcosSymptoms: string[];
  medicalHistory: string[];
  dietaryRestrictions: string[];
  goals: string[];
  targetWeight?: number;
  fitnessExperience: 'beginner' | 'intermediate' | 'advanced';
}

export const OnboardingFlow = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    age: 0,
    height: 0,
    weight: 0,
    activityLevel: 'sedentary',
    pcosSymptoms: [],
    medicalHistory: [],
    dietaryRestrictions: [],
    goals: [],
    fitnessExperience: 'beginner',
  });
  const [loading, setLoading] = useState(false);
  const { updateUserProfile } = useAuth();

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleComplete = async () => {
    try {
      setLoading(true);
      const profileUpdate: Partial<UserProfile> = {
        ...onboardingData,
        onboardingCompleted: true,
        updatedAt: new Date(),
      };
      
      await updateUserProfile(profileUpdate);
    } catch (error) {
      console.error('Error completing onboarding:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOnboardingData = (stepData: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...stepData }));
  };

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <BasicInfoStep
            data={onboardingData}
            onUpdate={updateOnboardingData}
          />
        );
      case 1:
        return (
          <PCOSAssessmentStep
            data={onboardingData}
            onUpdate={updateOnboardingData}
          />
        );
      case 2:
        return (
          <GoalsStep
            data={onboardingData}
            onUpdate={updateOnboardingData}
          />
        );
      case 3:
        return (
          <FitnessExperienceStep
            data={onboardingData}
            onUpdate={updateOnboardingData}
          />
        );
      default:
        return 'Unknown step';
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 0:
        return onboardingData.age > 0 && onboardingData.height > 0 && onboardingData.weight > 0;
      case 1:
        return onboardingData.pcosSymptoms.length > 0;
      case 2:
        return onboardingData.goals.length > 0;
      case 3:
        return true; // Fitness experience has a default value
      default:
        return false;
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" textAlign="center" gutterBottom>
          Let's Personalize Your Journey
        </Typography>
        <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 4 }}>
          Help us understand your needs to create the perfect PCOS fitness plan for you
        </Typography>

        <Paper sx={{ p: 3, mb: 4 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        <Paper sx={{ p: 4, minHeight: '400px' }}>
          {getStepContent(activeStep)}
        </Paper>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>

          <Box sx={{ flex: '1 1 auto' }} />

          {activeStep === steps.length - 1 ? (
            <Button
              onClick={handleComplete}
              variant="contained"
              disabled={!isStepValid(activeStep) || loading}
            >
              {loading ? 'Completing...' : 'Complete Setup'}
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              variant="contained"
              disabled={!isStepValid(activeStep)}
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Container>
  );
};