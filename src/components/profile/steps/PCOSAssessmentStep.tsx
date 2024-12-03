import {
  Box,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Chip,
  Grid,
} from '@mui/material';

interface PCOSAssessmentStepProps {
  data: {
    pcosSymptoms: string[];
    medicalHistory: string[];
    dietaryRestrictions: string[];
  };
  onUpdate: (data: any) => void;
}

export const PCOSAssessmentStep = ({ data, onUpdate }: PCOSAssessmentStepProps) => {
  const handleSymptomsChange = (symptom: string, checked: boolean) => {
    const updated = checked
      ? [...data.pcosSymptoms, symptom]
      : data.pcosSymptoms.filter(s => s !== symptom);
    onUpdate({ pcosSymptoms: updated });
  };

  const handleMedicalHistoryChange = (condition: string, checked: boolean) => {
    const updated = checked
      ? [...data.medicalHistory, condition]
      : data.medicalHistory.filter(c => c !== condition);
    onUpdate({ medicalHistory: updated });
  };

  const handleDietaryChange = (restriction: string, checked: boolean) => {
    const updated = checked
      ? [...data.dietaryRestrictions, restriction]
      : data.dietaryRestrictions.filter(r => r !== restriction);
    onUpdate({ dietaryRestrictions: updated });
  };

  const pcosSymptoms = [
    'Irregular periods',
    'Weight gain/difficulty losing weight',
    'Excess hair growth (hirsutism)',
    'Hair loss/thinning',
    'Acne',
    'Dark skin patches',
    'Mood changes/depression',
    'Fatigue',
    'Sleep problems',
    'Difficulty getting pregnant',
  ];

  const medicalConditions = [
    'Type 2 diabetes',
    'Pre-diabetes/insulin resistance',
    'High blood pressure',
    'High cholesterol',
    'Sleep apnea',
    'Anxiety/depression',
    'Thyroid issues',
    'None of the above',
  ];

  const dietaryRestrictions = [
    'Vegetarian',
    'Vegan',
    'Gluten-free',
    'Dairy-free',
    'Low-carb/Keto',
    'Mediterranean diet',
    'Anti-inflammatory diet',
    'No restrictions',
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        PCOS Assessment
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Help us understand your PCOS symptoms and health background
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Current PCOS Symptoms
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Select all symptoms you currently experience:
          </Typography>
          <FormGroup>
            <Grid container spacing={1}>
              {pcosSymptoms.map((symptom) => (
                <Grid item xs={12} sm={6} key={symptom}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={data.pcosSymptoms.includes(symptom)}
                        onChange={(e) => handleSymptomsChange(symptom, e.target.checked)}
                      />
                    }
                    label={symptom}
                  />
                </Grid>
              ))}
            </Grid>
          </FormGroup>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Medical History
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Do you have any of these conditions?
          </Typography>
          <FormGroup>
            <Grid container spacing={1}>
              {medicalConditions.map((condition) => (
                <Grid item xs={12} sm={6} key={condition}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={data.medicalHistory.includes(condition)}
                        onChange={(e) => handleMedicalHistoryChange(condition, e.target.checked)}
                      />
                    }
                    label={condition}
                  />
                </Grid>
              ))}
            </Grid>
          </FormGroup>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Dietary Preferences
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Select your dietary preferences or restrictions:
          </Typography>
          <FormGroup>
            <Grid container spacing={1}>
              {dietaryRestrictions.map((restriction) => (
                <Grid item xs={12} sm={6} key={restriction}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={data.dietaryRestrictions.includes(restriction)}
                        onChange={(e) => handleDietaryChange(restriction, e.target.checked)}
                      />
                    }
                    label={restriction}
                  />
                </Grid>
              ))}
            </Grid>
          </FormGroup>
        </Grid>

        {data.pcosSymptoms.length > 0 && (
          <Grid item xs={12}>
            <Typography variant="subtitle2" gutterBottom>
              Selected Symptoms:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {data.pcosSymptoms.map((symptom) => (
                <Chip key={symptom} label={symptom} size="small" color="primary" variant="outlined" />
              ))}
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};