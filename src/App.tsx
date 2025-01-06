import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Routes, Route } from 'react-router-dom';
import { theme } from './theme';
import { useAuth } from './contexts/AuthContext';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { ExerciseLibrary } from './pages/ExerciseLibrary';
import { NutritionPage } from './pages/NutritionPage';
import { ProgressPage } from './pages/ProgressPage';
import { Layout } from './components/layout/Layout';

function App() {
  const { currentUser } = useAuth();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <Routes>
          <Route 
            path="/" 
            element={currentUser ? <Dashboard /> : <AuthPage />} 
          />
          <Route 
            path="/auth" 
            element={<AuthPage />} 
          />
          <Route 
            path="/dashboard" 
            element={currentUser ? <Dashboard /> : <AuthPage />} 
          />
          <Route 
            path="/exercises" 
            element={currentUser ? <ExerciseLibrary /> : <AuthPage />} 
          />
          <Route 
            path="/nutrition" 
            element={currentUser ? <NutritionPage /> : <AuthPage />} 
          />
          <Route 
            path="/progress" 
            element={currentUser ? <ProgressPage /> : <AuthPage />} 
          />
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}

export default App
