import { Box, Container, Typography, Button, Card, CardContent } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

export const Dashboard = () => {
  const { currentUser, userProfile, logout } = useAuth();

  return (
    <Container maxWidth="md">
      <Box sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h2">
            Welcome, {currentUser?.displayName || 'User'}!
          </Typography>
          <Button variant="outlined" onClick={logout}>
            Sign Out
          </Button>
        </Box>

        {!userProfile?.onboardingCompleted && (
          <Card sx={{ mb: 4, bgcolor: 'primary.light', color: 'primary.contrastText' }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Complete Your Profile
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                Let's personalize your PCOS fitness journey with a quick questionnaire.
              </Typography>
              <Button variant="contained" color="secondary">
                Start Onboarding
              </Button>
            </CardContent>
          </Card>
        )}

        <Typography variant="h4" gutterBottom>
          Your PCOS Fitness Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Track your workouts, nutrition, and progress all in one place.
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Today's Workout
              </Typography>
              <Typography variant="body2" color="text.secondary">
                No workout scheduled yet. Let's get started!
              </Typography>
              <Button variant="contained" sx={{ mt: 2 }} fullWidth>
                Generate Workout
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Nutrition Tracking
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Log your meals and track your PCOS-friendly nutrition.
              </Typography>
              <Button variant="contained" sx={{ mt: 2 }} fullWidth>
                Log Food
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Progress Tracking
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Monitor your weight, measurements, and symptoms.
              </Typography>
              <Button variant="contained" sx={{ mt: 2 }} fullWidth>
                Log Progress
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                AI Coach
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Get personalized advice for your PCOS management.
              </Typography>
              <Button variant="contained" sx={{ mt: 2 }} fullWidth>
                Chat with AI
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Container>
  );
};