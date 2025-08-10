import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Container, Typography } from '@mui/material';
import { theme } from './theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="sm">
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            py: 3,
          }}
        >
          <Typography variant="h1" color="primary" gutterBottom>
            PCOS Fitness
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Your personalized health and fitness companion for PCOS management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Coming soon: Authentication, workouts, nutrition tracking, and more!
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  )
}

export default App
