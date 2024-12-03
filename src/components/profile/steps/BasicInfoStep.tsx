import {
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  InputAdornment,
} from '@mui/material';

interface BasicInfoStepProps {
  data: {
    age: number;
    height: number;
    weight: number;
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
    targetWeight?: number;
  };
  onUpdate: (data: any) => void;
}

export const BasicInfoStep = ({ data, onUpdate }: BasicInfoStepProps) => {
  const handleChange = (field: string, value: any) => {
    onUpdate({ [field]: value });
  };

  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary (Little to no exercise)' },
    { value: 'light', label: 'Light (Light exercise 1-3 days/week)' },
    { value: 'moderate', label: 'Moderate (Moderate exercise 3-5 days/week)' },
    { value: 'active', label: 'Active (Hard exercise 6-7 days/week)' },
    { value: 'very_active', label: 'Very Active (Physical job + exercise)' },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Basic Information
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Let's start with some basic information about you
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Age"
            type="number"
            value={data.age || ''}
            onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
            InputProps={{
              inputProps: { min: 18, max: 100 }
            }}
            helperText="Must be 18 or older"
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Height"
            type="number"
            value={data.height || ''}
            onChange={(e) => handleChange('height', parseInt(e.target.value) || 0)}
            InputProps={{
              endAdornment: <InputAdornment position="end">cm</InputAdornment>,
              inputProps: { min: 100, max: 250 }
            }}
            helperText="Enter your height in centimeters"
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Current Weight"
            type="number"
            value={data.weight || ''}
            onChange={(e) => handleChange('weight', parseFloat(e.target.value) || 0)}
            InputProps={{
              endAdornment: <InputAdornment position="end">kg</InputAdornment>,
              inputProps: { min: 30, max: 300, step: 0.1 }
            }}
            helperText="Enter your current weight in kilograms"
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Target Weight (Optional)"
            type="number"
            value={data.targetWeight || ''}
            onChange={(e) => handleChange('targetWeight', parseFloat(e.target.value) || undefined)}
            InputProps={{
              endAdornment: <InputAdornment position="end">kg</InputAdornment>,
              inputProps: { min: 30, max: 300, step: 0.1 }
            }}
            helperText="Your weight goal (optional)"
          />
        </Grid>

        <Grid item xs={12}>
          <FormControl fullWidth>
            <InputLabel>Activity Level</InputLabel>
            <Select
              value={data.activityLevel}
              label="Activity Level"
              onChange={(e) => handleChange('activityLevel', e.target.value)}
            >
              {activityLevels.map((level) => (
                <MenuItem key={level.value} value={level.value}>
                  {level.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Box>
  );
};