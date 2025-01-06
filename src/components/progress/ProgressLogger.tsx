import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment,
  Chip,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import {
  Add,
  Scale,
  StraightenRounded,
  CameraAlt,
  FavoriteRounded,
  TrendingUp,
} from '@mui/icons-material';
import { ProgressLog } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface ProgressLoggerProps {
  onProgressAdded: (progress: ProgressLog) => void;
}

export const ProgressLogger = ({ onProgressAdded }: ProgressLoggerProps) => {
  const { currentUser } = useAuth();
  const [showLogger, setShowLogger] = useState(false);
  const [logType, setLogType] = useState<'weight' | 'measurements' | 'photos' | 'symptoms'>('weight');
  const [weight, setWeight] = useState<number>(0);
  const [measurements, setMeasurements] = useState({
    waist: 0,
    hips: 0,
    chest: 0,
    arms: 0,
    thighs: 0,
  });
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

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
    'Difficulty concentrating',
    'Food cravings',
    'Bloating',
    'Joint pain',
  ];

  const handleSaveProgress = () => {
    if (!currentUser) return;

    let progressData: Omit<ProgressLog, 'id' | 'userId'> = {
      type: logType,
      date: new Date(date),
      notes,
    };

    switch (logType) {
      case 'weight':
        if (weight <= 0) return;
        progressData.value = weight;
        break;
      case 'measurements':
        const nonZeroMeasurements = Object.fromEntries(
          Object.entries(measurements).filter(([_, value]) => value > 0)
        );
        if (Object.keys(nonZeroMeasurements).length === 0) return;
        progressData.measurements = nonZeroMeasurements;
        break;
      case 'symptoms':
        if (selectedSymptoms.length === 0) return;
        progressData.symptoms = selectedSymptoms;
        break;
      default:
        return;
    }

    const newProgress: ProgressLog = {
      ...progressData,
      id: Date.now().toString(),
      userId: currentUser.uid,
    } as ProgressLog;

    onProgressAdded(newProgress);
    
    // Reset form
    setWeight(0);
    setMeasurements({ waist: 0, hips: 0, chest: 0, arms: 0, thighs: 0 });
    setSelectedSymptoms([]);
    setNotes('');
    setShowLogger(false);
  };

  const handleSymptomToggle = (symptom: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'weight': return <Scale color="primary" />;
      case 'measurements': return <StraightenRounded color="secondary" />;
      case 'photos': return <CameraAlt color="info" />;
      case 'symptoms': return <FavoriteRounded color="error" />;
      default: return <TrendingUp />;
    }
  };

  const quickLogOptions = [
    {
      type: 'weight' as const,
      title: 'Weight',
      description: 'Track your weight changes over time',
      color: 'primary',
    },
    {
      type: 'measurements' as const,
      title: 'Measurements',
      description: 'Body measurements for progress tracking',
      color: 'secondary',
    },
    {
      type: 'symptoms' as const,
      title: 'PCOS Symptoms',
      description: 'Monitor symptom patterns and triggers',
      color: 'error',
    },
  ];

  return (
    <Box>
      {!showLogger ? (
        <Grid container spacing={2}>
          {quickLogOptions.map((option) => (
            <Grid item xs={12} sm={4} key={option.type}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 3,
                  },
                }}
                onClick={() => {
                  setLogType(option.type);
                  setShowLogger(true);
                }}
              >
                <CardContent sx={{ textAlign: 'center', py: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    {getLogIcon(option.type)}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {option.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {option.description}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Add />}
                    sx={{ mt: 2 }}
                    color={option.color as any}
                  >
                    Log {option.title}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              {getLogIcon(logType)}
              <Typography variant="h6" sx={{ ml: 1 }}>
                Log {logType.charAt(0).toUpperCase() + logType.slice(1)}
              </Typography>
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              {logType === 'weight' && (
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Weight"
                    type="number"
                    value={weight || ''}
                    onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                    fullWidth
                    InputProps={{
                      endAdornment: <InputAdornment position="end">kg</InputAdornment>,
                      inputProps: { min: 30, max: 300, step: 0.1 }
                    }}
                  />
                </Grid>
              )}

              {logType === 'measurements' && (
                <>
                  {Object.entries(measurements).map(([key, value]) => (
                    <Grid item xs={12} sm={6} md={4} key={key}>
                      <TextField
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        type="number"
                        value={value || ''}
                        onChange={(e) =>
                          setMeasurements(prev => ({
                            ...prev,
                            [key]: parseFloat(e.target.value) || 0
                          }))
                        }
                        fullWidth
                        InputProps={{
                          endAdornment: <InputAdornment position="end">cm</InputAdornment>,
                          inputProps: { min: 0, max: 200, step: 0.5 }
                        }}
                      />
                    </Grid>
                  ))}
                </>
              )}

              {logType === 'symptoms' && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" gutterBottom>
                    Select symptoms you're experiencing today:
                  </Typography>
                  <FormGroup>
                    <Grid container spacing={1}>
                      {pcosSymptoms.map((symptom) => (
                        <Grid item xs={12} sm={6} key={symptom}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={selectedSymptoms.includes(symptom)}
                                onChange={() => handleSymptomToggle(symptom)}
                              />
                            }
                            label={symptom}
                          />
                        </Grid>
                      ))}
                    </Grid>
                  </FormGroup>
                  
                  {selectedSymptoms.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="caption" color="text.secondary">
                        Selected symptoms:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                        {selectedSymptoms.map((symptom) => (
                          <Chip key={symptom} label={symptom} size="small" color="secondary" />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Grid>
              )}

              <Grid item xs={12}>
                <TextField
                  label="Notes (optional)"
                  multiline
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  fullWidth
                  placeholder="How are you feeling? Any observations about your progress..."
                />
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={() => setShowLogger(false)}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                onClick={handleSaveProgress}
                disabled={
                  (logType === 'weight' && weight <= 0) ||
                  (logType === 'measurements' && Object.values(measurements).every(v => v <= 0)) ||
                  (logType === 'symptoms' && selectedSymptoms.length === 0)
                }
              >
                Save Progress
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {logType === 'weight' && showLogger && (
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            💡 <strong>PCOS Weight Tip:</strong> Weight can fluctuate due to hormones, water retention, and muscle gain. 
            Focus on overall trends rather than daily changes.
          </Typography>
        </Alert>
      )}

      {logType === 'symptoms' && showLogger && (
        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            📊 <strong>Symptom Tracking:</strong> Regular logging helps identify patterns and triggers. 
            Share this data with your healthcare provider for better PCOS management.
          </Typography>
        </Alert>
      )}
    </Box>
  );
};