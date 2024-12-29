import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Button,
  DatePicker,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers/DatePicker';
import { Restaurant, TrendingUp, Add } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { FoodLogger } from '../components/nutrition/FoodLogger';
import { NutritionDashboard } from '../components/nutrition/NutritionDashboard';
import { FoodLog, Meal } from '../types';

export const NutritionPage = () => {
  const { currentUser, userProfile } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState(0);
  const [currentFoodLog, setCurrentFoodLog] = useState<FoodLog | null>(null);
  const [showFoodLogger, setShowFoodLogger] = useState(false);

  useEffect(() => {
    // Load food log for selected date
    loadFoodLogForDate(selectedDate);
  }, [selectedDate, currentUser]);

  const loadFoodLogForDate = async (date: Date) => {
    if (!currentUser) return;

    // In a real app, this would fetch from Firebase
    // For now, we'll use local state
    const dateKey = date.toISOString().split('T')[0];
    const savedLog = localStorage.getItem(`foodLog_${currentUser.uid}_${dateKey}`);
    
    if (savedLog) {
      const parsed = JSON.parse(savedLog);
      setCurrentFoodLog({
        ...parsed,
        date: new Date(parsed.date),
        meals: parsed.meals.map((meal: any) => ({
          ...meal,
          time: new Date(meal.time),
        })),
      });
    } else {
      setCurrentFoodLog(null);
    }
  };

  const handleMealAdded = (meal: Meal) => {
    if (!currentUser) return;

    const updatedLog: FoodLog = {
      id: currentFoodLog?.id || Date.now().toString(),
      userId: currentUser.uid,
      date: selectedDate,
      meals: currentFoodLog ? [...currentFoodLog.meals, meal] : [meal],
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
    };

    // Calculate totals
    const totals = updatedLog.meals.reduce(
      (sum, m) => {
        const mealTotals = m.foods.reduce(
          (mSum, food) => ({
            calories: mSum.calories + food.calories,
            protein: mSum.protein + food.protein,
            carbs: mSum.carbs + food.carbs,
            fat: mSum.fat + food.fat,
          }),
          { calories: 0, protein: 0, carbs: 0, fat: 0 }
        );
        return {
          calories: sum.calories + mealTotals.calories,
          protein: sum.protein + mealTotals.protein,
          carbs: sum.carbs + mealTotals.carbs,
          fat: sum.fat + mealTotals.fat,
        };
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    updatedLog.totalCalories = totals.calories;
    updatedLog.totalProtein = totals.protein;
    updatedLog.totalCarbs = totals.carbs;
    updatedLog.totalFat = totals.fat;

    setCurrentFoodLog(updatedLog);
    setShowFoodLogger(false);

    // Save to localStorage (in real app, save to Firebase)
    const dateKey = selectedDate.toISOString().split('T')[0];
    localStorage.setItem(
      `foodLog_${currentUser.uid}_${dateKey}`,
      JSON.stringify(updatedLog)
    );
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  if (!userProfile) {
    return (
      <Container>
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography variant="h6">Loading your nutrition profile...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="lg">
        <Box sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h3">
              Nutrition Tracking
            </Typography>
            <MuiDatePicker
              label="Select Date"
              value={selectedDate}
              onChange={(newValue) => newValue && setSelectedDate(newValue)}
              maxDate={new Date()}
              slotProps={{ textField: { size: 'small' } }}
            />
          </Box>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Track your PCOS-friendly nutrition with personalized recommendations and insights
          </Typography>

          {showFoodLogger ? (
            <Box>
              <Button
                variant="outlined"
                onClick={() => setShowFoodLogger(false)}
                sx={{ mb: 3 }}
              >
                ← Back to Dashboard
              </Button>
              <FoodLogger
                selectedDate={selectedDate}
                onMealAdded={handleMealAdded}
              />
            </Box>
          ) : (
            <Box>
              <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 3 }}>
                <Tab
                  icon={<TrendingUp />}
                  label="Dashboard"
                  iconPosition="start"
                />
                <Tab
                  icon={<Restaurant />}
                  label="Food Log"
                  iconPosition="start"
                />
              </Tabs>

              {activeTab === 0 && (
                <NutritionDashboard
                  foodLog={currentFoodLog}
                  userProfile={userProfile}
                  onAddMeal={() => setShowFoodLogger(true)}
                />
              )}

              {activeTab === 1 && (
                <FoodLogger
                  selectedDate={selectedDate}
                  onMealAdded={handleMealAdded}
                />
              )}
            </Box>
          )}
        </Box>
      </Container>
    </LocalizationProvider>
  );
};