import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Grid,
  InputAdornment,
  Autocomplete,
  Alert,
} from '@mui/material';
import {
  Add,
  Search,
  Delete,
  Restaurant,
  LocalDining,
  Breakfast,
  LunchDining,
} from '@mui/icons-material';
import { pcosFood, searchFoods, getRecommendedFoods } from '../../data/foods';
import { useAuth } from '../../contexts/AuthContext';
import { FoodItem, Meal, FoodEntry } from '../../types';

interface FoodLoggerProps {
  selectedDate: Date;
  onMealAdded: (meal: Meal) => void;
}

export const FoodLogger = ({ selectedDate, onMealAdded }: FoodLoggerProps) => {
  const { userProfile } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<FoodItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [quantity, setQuantity] = useState<number>(100);
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [currentMeal, setCurrentMeal] = useState<FoodEntry[]>([]);
  const [showAddFood, setShowAddFood] = useState(false);
  const [recommendedFoods, setRecommendedFoods] = useState<FoodItem[]>([]);

  useEffect(() => {
    if (userProfile?.pcosSymptoms) {
      setRecommendedFoods(getRecommendedFoods(userProfile.pcosSymptoms));
    }
  }, [userProfile]);

  useEffect(() => {
    if (searchQuery.trim()) {
      setSearchResults(searchFoods(searchQuery));
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleAddFood = () => {
    if (!selectedFood) return;

    const multiplier = quantity / 100;
    const foodEntry: FoodEntry = {
      foodId: selectedFood.id,
      quantity,
      calories: selectedFood.calories * multiplier,
      protein: selectedFood.protein * multiplier,
      carbs: selectedFood.carbs * multiplier,
      fat: selectedFood.fat * multiplier,
    };

    setCurrentMeal(prev => [...prev, foodEntry]);
    setSelectedFood(null);
    setQuantity(100);
    setShowAddFood(false);
  };

  const removeFoodFromMeal = (index: number) => {
    setCurrentMeal(prev => prev.filter((_, i) => i !== index));
  };

  const saveMeal = () => {
    if (currentMeal.length === 0) return;

    const meal: Meal = {
      id: Date.now().toString(),
      type: mealType,
      foods: currentMeal,
      time: new Date(),
    };

    onMealAdded(meal);
    setCurrentMeal([]);
  };

  const getFoodById = (id: string) => pcosFood.find(f => f.id === id);

  const getMealTotals = () => {
    return currentMeal.reduce(
      (totals, food) => ({
        calories: totals.calories + food.calories,
        protein: totals.protein + food.protein,
        carbs: totals.carbs + food.carbs,
        fat: totals.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  const getMealIcon = (type: string) => {
    switch (type) {
      case 'breakfast': return <Breakfast />;
      case 'lunch': return <LunchDining />;
      case 'dinner': return <Restaurant />;
      case 'snack': return <LocalDining />;
      default: return <Restaurant />;
    }
  };

  const getRatingColor = (rating: FoodItem['pcosRating']) => {
    switch (rating) {
      case 'excellent': return 'success';
      case 'good': return 'primary';
      case 'moderate': return 'warning';
      case 'avoid': return 'error';
      default: return 'default';
    }
  };

  const mealTotals = getMealTotals();

  return (
    <Box>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            {getMealIcon(mealType)}
            <Typography variant="h6" sx={{ ml: 1, mr: 2 }}>
              Log {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map((type) => (
                <Button
                  key={type}
                  size="small"
                  variant={mealType === type ? 'contained' : 'outlined'}
                  onClick={() => setMealType(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </Box>
          </Box>

          {/* PCOS Recommended Foods */}
          {recommendedFoods.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" gutterBottom>
                🌟 PCOS-Friendly Recommendations for You:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {recommendedFoods.slice(0, 6).map((food) => (
                  <Chip
                    key={food.id}
                    label={food.name}
                    size="small"
                    color="success"
                    onClick={() => {
                      setSelectedFood(food);
                      setShowAddFood(true);
                    }}
                    sx={{ cursor: 'pointer' }}
                  />
                ))}
              </Box>
            </Box>
          )}

          {/* Current Meal */}
          {currentMeal.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" gutterBottom>
                Current Meal ({currentMeal.length} items)
              </Typography>
              <List dense>
                {currentMeal.map((foodEntry, index) => {
                  const food = getFoodById(foodEntry.foodId);
                  return (
                    <ListItem key={index}>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {food?.name}
                            <Chip 
                              label={food?.pcosRating} 
                              size="small" 
                              color={getRatingColor(food?.pcosRating || 'moderate')}
                            />
                          </Box>
                        }
                        secondary={`${foodEntry.quantity}g • ${Math.round(foodEntry.calories)} cal • P: ${Math.round(foodEntry.protein)}g • C: ${Math.round(foodEntry.carbs)}g • F: ${Math.round(foodEntry.fat)}g`}
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" onClick={() => removeFoodFromMeal(index)}>
                          <Delete />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  );
                })}
              </List>

              <Card variant="outlined" sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', mb: 2 }}>
                <CardContent sx={{ py: 2 }}>
                  <Typography variant="h6">Meal Totals</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={3}>
                      <Typography variant="body2">Calories</Typography>
                      <Typography variant="h6">{Math.round(mealTotals.calories)}</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography variant="body2">Protein</Typography>
                      <Typography variant="h6">{Math.round(mealTotals.protein)}g</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography variant="body2">Carbs</Typography>
                      <Typography variant="h6">{Math.round(mealTotals.carbs)}g</Typography>
                    </Grid>
                    <Grid item xs={3}>
                      <Typography variant="body2">Fat</Typography>
                      <Typography variant="h6">{Math.round(mealTotals.fat)}g</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              <Button
                variant="contained"
                color="success"
                onClick={saveMeal}
                fullWidth
                sx={{ mb: 2 }}
              >
                Save {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
              </Button>
            </Box>
          )}

          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => setShowAddFood(true)}
            fullWidth
          >
            Add Food to {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
          </Button>
        </CardContent>
      </Card>

      {/* Add Food Dialog */}
      <Dialog
        open={showAddFood}
        onClose={() => setShowAddFood(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add Food to {mealType.charAt(0).toUpperCase() + mealType.slice(1)}</DialogTitle>
        <DialogContent>
          <Autocomplete
            options={pcosFood}
            getOptionLabel={(option) => option.name}
            renderOption={(props, option) => (
              <Box component="li" {...props}>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body1">{option.name}</Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Chip 
                      label={option.pcosRating} 
                      size="small" 
                      color={getRatingColor(option.pcosRating)}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {option.calories} cal per 100g
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
            value={selectedFood}
            onChange={(_, value) => setSelectedFood(value)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search for food"
                InputProps={{
                  ...params.InputProps,
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
            )}
          />

          {selectedFood && (
            <Box sx={{ mb: 2 }}>
              <Alert severity="info" sx={{ mb: 2 }}>
                <Typography variant="subtitle2">{selectedFood.name}</Typography>
                <Typography variant="body2">
                  PCOS Rating: <strong>{selectedFood.pcosRating}</strong>
                </Typography>
                {selectedFood.benefits && selectedFood.benefits.length > 0 && (
                  <Typography variant="body2">
                    Benefits: {selectedFood.benefits.join(', ')}
                  </Typography>
                )}
              </Alert>

              <TextField
                label="Quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                InputProps={{
                  endAdornment: <InputAdornment position="end">grams</InputAdornment>,
                }}
                fullWidth
                sx={{ mb: 2 }}
              />

              {quantity > 0 && (
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="subtitle2" gutterBottom>
                      Nutrition for {quantity}g:
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={3}>
                        <Typography variant="caption">Calories</Typography>
                        <Typography variant="body2">
                          {Math.round((selectedFood.calories * quantity) / 100)}
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="caption">Protein</Typography>
                        <Typography variant="body2">
                          {Math.round((selectedFood.protein * quantity) / 100)}g
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="caption">Carbs</Typography>
                        <Typography variant="body2">
                          {Math.round((selectedFood.carbs * quantity) / 100)}g
                        </Typography>
                      </Grid>
                      <Grid item xs={3}>
                        <Typography variant="caption">Fat</Typography>
                        <Typography variant="body2">
                          {Math.round((selectedFood.fat * quantity) / 100)}g
                        </Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowAddFood(false)}>Cancel</Button>
          <Button 
            onClick={handleAddFood} 
            variant="contained"
            disabled={!selectedFood || quantity <= 0}
          >
            Add Food
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};