import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
  Chip,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { Exercise } from '../types';
import { exerciseDatabase } from '../data/exercises';
import { ExerciseCard } from '../components/workout/ExerciseCard';

export const ExerciseLibrary = () => {
  const [selectedPattern, setSelectedPattern] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [equipmentFilter, setEquipmentFilter] = useState<string>('all');

  const movementPatterns = [
    { value: 'all', label: 'All Exercises' },
    { value: 'squat', label: 'Squat Pattern' },
    { value: 'hinge', label: 'Hinge Pattern' },
    { value: 'push', label: 'Push Pattern' },
    { value: 'pull', label: 'Pull Pattern' },
    { value: 'lunge', label: 'Lunge Pattern' },
    { value: 'carry', label: 'Carry Pattern' },
    { value: 'rotation', label: 'Rotation Pattern' },
  ];

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: '1', label: 'Beginner' },
    { value: '2', label: 'Intermediate' },
    { value: '3', label: 'Advanced' },
  ];

  const equipmentOptions = [
    { value: 'all', label: 'All Equipment' },
    { value: 'none', label: 'No Equipment' },
    { value: 'dumbbells', label: 'Dumbbells' },
    { value: 'resistance band', label: 'Resistance Band' },
    { value: 'kettlebell', label: 'Kettlebell' },
  ];

  const getFilteredExercises = (): Exercise[] => {
    return exerciseDatabase.filter(exercise => {
      const patternMatch = selectedPattern === 'all' || exercise.movementPattern === selectedPattern;
      const difficultyMatch = difficultyFilter === 'all' || exercise.difficulty.toString() === difficultyFilter;
      const searchMatch = searchTerm === '' || 
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.targetMuscles.some(muscle => muscle.toLowerCase().includes(searchTerm.toLowerCase()));
      
      let equipmentMatch = true;
      if (equipmentFilter === 'none') {
        equipmentMatch = exercise.equipment.length === 0;
      } else if (equipmentFilter !== 'all') {
        equipmentMatch = exercise.equipment.includes(equipmentFilter);
      }

      return patternMatch && difficultyMatch && searchMatch && equipmentMatch;
    });
  };

  const filteredExercises = getFilteredExercises();
  const exercisesByPattern = movementPatterns.slice(1).map(pattern => ({
    pattern: pattern.value,
    label: pattern.label,
    exercises: exerciseDatabase.filter(ex => ex.movementPattern === pattern.value),
    count: exerciseDatabase.filter(ex => ex.movementPattern === pattern.value).length
  }));

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h3" gutterBottom textAlign="center">
          Exercise Library
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
          Discover PCOS-friendly exercises organized by the seven fundamental movement patterns
        </Typography>

        {/* Movement Pattern Overview */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Seven Movement Patterns
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Our exercises are built around seven fundamental movement patterns that form the foundation of functional fitness
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {exercisesByPattern.map(({ pattern, label, count }) => (
              <Chip
                key={pattern}
                label={`${label} (${count})`}
                variant="outlined"
                color="primary"
                onClick={() => setSelectedPattern(pattern)}
                sx={{ 
                  cursor: 'pointer',
                  bgcolor: selectedPattern === pattern ? 'primary.light' : 'transparent'
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Filters */}
        <Box sx={{ mb: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FilterList /> Filter Exercises
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                placeholder="Search exercises..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                size="small"
              />
            </Grid>
            
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Movement Pattern</InputLabel>
                <Select
                  value={selectedPattern}
                  label="Movement Pattern"
                  onChange={(e) => setSelectedPattern(e.target.value)}
                >
                  {movementPatterns.map((pattern) => (
                    <MenuItem key={pattern.value} value={pattern.value}>
                      {pattern.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Difficulty</InputLabel>
                <Select
                  value={difficultyFilter}
                  label="Difficulty"
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                >
                  {difficulties.map((diff) => (
                    <MenuItem key={diff.value} value={diff.value}>
                      {diff.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">
                <InputLabel>Equipment</InputLabel>
                <Select
                  value={equipmentFilter}
                  label="Equipment"
                  onChange={(e) => setEquipmentFilter(e.target.value)}
                >
                  {equipmentOptions.map((equipment) => (
                    <MenuItem key={equipment.value} value={equipment.value}>
                      {equipment.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* Results */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="h6">
            {filteredExercises.length} Exercise{filteredExercises.length !== 1 ? 's' : ''} Found
          </Typography>
        </Box>

        {/* Exercise Grid */}
        <Grid container spacing={3}>
          {filteredExercises.map((exercise) => (
            <Grid item xs={12} md={6} lg={4} key={exercise.id}>
              <ExerciseCard 
                exercise={exercise} 
                showDetails={true}
              />
            </Grid>
          ))}
        </Grid>

        {filteredExercises.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No exercises found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your filters to see more exercises
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};