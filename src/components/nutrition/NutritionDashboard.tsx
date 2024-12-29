import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  LinearProgress,
  Chip,
  List,
  ListItem,
  ListItemText,
  Button,
  Alert,
  CircularProgress,
} from '@mui/material';
import { 
  Restaurant, 
  TrendingUp, 
  LocalDining,
  Favorite,
  Schedule 
} from '@mui/icons-material';
import { FoodLog, Meal, UserProfile } from '../../types';
import { pcosFood } from '../../data/foods';

interface NutritionDashboardProps {
  foodLog: FoodLog | null;
  userProfile: UserProfile;
  onAddMeal: () => void;
}

interface DailyTargets {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export const NutritionDashboard = ({ foodLog, userProfile, onAddMeal }: NutritionDashboardProps) => {
  const [dailyTargets, setDailyTargets] = useState<DailyTargets>({
    calories: 1800,
    protein: 120,
    carbs: 180,
    fat: 70,
    fiber: 25,
  });

  useEffect(() => {
    // Calculate personalized daily targets based on user profile
    const calculateTargets = () => {
      let baseCalories = 1600; // Base for sedentary PCOS women
      
      // Adjust for activity level
      const activityMultipliers = {
        sedentary: 1.0,
        light: 1.2,
        moderate: 1.4,
        active: 1.6,
        very_active: 1.8,
      };
      
      baseCalories *= activityMultipliers[userProfile.activityLevel] || 1.0;
      
      // Adjust for goals
      if (userProfile.goals.includes('Lose weight sustainably')) {
        baseCalories *= 0.85; // 15% deficit
      } else if (userProfile.goals.includes('Build lean muscle mass')) {
        baseCalories *= 1.1; // 10% surplus
      }
      
      // PCOS-specific macro targets (higher protein, moderate carbs)
      const protein = Math.round(baseCalories * 0.25 / 4); // 25% protein
      const carbs = Math.round(baseCalories * 0.40 / 4); // 40% carbs (PCOS-friendly)
      const fat = Math.round(baseCalories * 0.35 / 9); // 35% fat
      const fiber = Math.round(baseCalories / 1000 * 14); // 14g per 1000 calories
      
      return {
        calories: Math.round(baseCalories),
        protein,
        carbs,
        fat,
        fiber,
      };
    };

    setDailyTargets(calculateTargets());
  }, [userProfile]);

  const getTodaysTotals = () => {
    if (!foodLog) return { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 };
    
    return foodLog.meals.reduce((totals, meal) => {
      const mealTotals = meal.foods.reduce((mealSum, food) => ({
        calories: mealSum.calories + food.calories,
        protein: mealSum.protein + food.protein,
        carbs: mealSum.carbs + food.carbs,
        fat: mealSum.fat + food.fat,
        fiber: mealSum.fiber || 0, // Add fiber calculation
      }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
      
      return {
        calories: totals.calories + mealTotals.calories,
        protein: totals.protein + mealTotals.protein,
        carbs: totals.carbs + mealTotals.carbs,
        fat: totals.fat + mealTotals.fat,
        fiber: totals.fiber + mealTotals.fiber,
      };
    }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  };

  const getProgressColor = (current: number, target: number) => {
    const percentage = (current / target) * 100;
    if (percentage < 70) return 'error';
    if (percentage < 90) return 'warning';
    if (percentage <= 110) return 'success';
    return 'info';
  };

  const getPCOSInsights = () => {
    const totals = getTodaysTotals();
    const insights: string[] = [];
    
    if (totals.protein < dailyTargets.protein * 0.8) {
      insights.push('Consider adding more protein to support PCOS management and muscle maintenance.');
    }
    
    if (totals.fiber < dailyTargets.fiber * 0.8) {
      insights.push('Increase fiber intake with vegetables and legumes to help with insulin sensitivity.');
    }
    
    const proteinPercentage = (totals.protein * 4 / totals.calories) * 100;
    if (proteinPercentage > 30) {
      insights.push('Great protein intake! This supports hormone balance and satiety.');
    }
    
    if (foodLog?.meals.length === 0) {
      insights.push('Start logging your meals to track your PCOS-friendly nutrition goals.');
    }
    
    return insights;
  };

  const getMealBreakdown = () => {
    if (!foodLog) return [];
    
    return foodLog.meals.map(meal => {
      const mealTotals = meal.foods.reduce((sum, food) => ({
        calories: sum.calories + food.calories,
        foods: sum.foods + 1,
      }), { calories: 0, foods: 0 });
      
      return {
        ...meal,
        totalCalories: mealTotals.calories,
        foodCount: mealTotals.foods,
      };
    });
  };

  const totals = getTodaysTotals();
  const insights = getPCOSInsights();
  const mealBreakdown = getMealBreakdown();

  return (
    <Box>
      <Grid container spacing={3}>
        {/* Daily Progress */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <TrendingUp color="primary" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  Today's Nutrition Progress
                </Typography>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Calories
                    </Typography>
                    <Typography variant="h4">
                      {Math.round(totals.calories)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      of {dailyTargets.calories} target
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((totals.calories / dailyTargets.calories) * 100, 100)}
                      color={getProgressColor(totals.calories, dailyTargets.calories)}
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Protein
                    </Typography>
                    <Typography variant="h4">
                      {Math.round(totals.protein)}g
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      of {dailyTargets.protein}g target
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((totals.protein / dailyTargets.protein) * 100, 100)}
                      color={getProgressColor(totals.protein, dailyTargets.protein)}
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Carbs
                    </Typography>
                    <Typography variant="h4">
                      {Math.round(totals.carbs)}g
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      of {dailyTargets.carbs}g target
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((totals.carbs / dailyTargets.carbs) * 100, 100)}
                      color={getProgressColor(totals.carbs, dailyTargets.carbs)}
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={12} sm={6} md={3}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Fat
                    </Typography>
                    <Typography variant="h4">
                      {Math.round(totals.fat)}g
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      of {dailyTargets.fat}g target
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min((totals.fat / dailyTargets.fat) * 100, 100)}
                      color={getProgressColor(totals.fat, dailyTargets.fat)}
                      sx={{ mt: 1 }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* PCOS Insights */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Favorite color="secondary" />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  PCOS Nutrition Insights
                </Typography>
              </Box>
              
              {insights.length > 0 ? (
                insights.map((insight, index) => (
                  <Alert key={index} severity="info" sx={{ mb: 1 }}>
                    {insight}
                  </Alert>
                ))
              ) : (
                <Alert severity="success">
                  Great job! Your nutrition is well-balanced for PCOS management.
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Today's Meals */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Restaurant color="primary" />
                  <Typography variant="h6" sx={{ ml: 1 }}>
                    Today's Meals ({mealBreakdown.length})
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={onAddMeal}
                  startIcon={<LocalDining />}
                >
                  Add Meal
                </Button>
              </Box>

              {mealBreakdown.length > 0 ? (
                <List>
                  {mealBreakdown.map((meal, index) => (
                    <ListItem key={index} divider>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle1">
                              {meal.type.charAt(0).toUpperCase() + meal.type.slice(1)}
                            </Typography>
                            <Chip
                              label={`${Math.round(meal.totalCalories)} cal`}
                              size="small"
                              color="primary"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {meal.foodCount} food{meal.foodCount !== 1 ? 's' : ''} • 
                              {new Date(meal.time).toLocaleTimeString([], { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <LocalDining sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    No meals logged today
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Start tracking your PCOS-friendly nutrition
                  </Typography>
                  <Button variant="contained" onClick={onAddMeal}>
                    Log Your First Meal
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Macro Distribution */}
        {totals.calories > 0 && (
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Macro Distribution (PCOS Optimized)
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <CircularProgress
                        variant="determinate"
                        value={(totals.protein * 4 / totals.calories) * 100}
                        size={80}
                        thickness={8}
                        color="success"
                      />
                      <Typography variant="h6" sx={{ mt: 1 }}>
                        Protein
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {Math.round((totals.protein * 4 / totals.calories) * 100)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Target: 25%
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <CircularProgress
                        variant="determinate"
                        value={(totals.carbs * 4 / totals.calories) * 100}
                        size={80}
                        thickness={8}
                        color="primary"
                      />
                      <Typography variant="h6" sx={{ mt: 1 }}>
                        Carbs
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {Math.round((totals.carbs * 4 / totals.calories) * 100)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Target: 40%
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={4}>
                    <Box sx={{ textAlign: 'center' }}>
                      <CircularProgress
                        variant="determinate"
                        value={(totals.fat * 9 / totals.calories) * 100}
                        size={80}
                        thickness={8}
                        color="warning"
                      />
                      <Typography variant="h6" sx={{ mt: 1 }}>
                        Fat
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {Math.round((totals.fat * 9 / totals.calories) * 100)}%
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Target: 35%
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};