import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Alert,
  Button,
  Chip,
} from '@mui/material';
import {
  TrendingUp,
  Add,
  Analytics,
  Timeline,
  Today,
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';
import { ProgressLogger } from '../components/progress/ProgressLogger';
import { ProgressCharts } from '../components/progress/ProgressCharts';
import { ProgressLog } from '../types';

export const ProgressPage = () => {
  const { currentUser, userProfile } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [progressLogs, setProgressLogs] = useState<ProgressLog[]>([]);
  const [showLogger, setShowLogger] = useState(false);

  useEffect(() => {
    loadProgressLogs();
  }, [currentUser]);

  const loadProgressLogs = () => {
    if (!currentUser) return;

    // In a real app, this would fetch from Firebase
    const savedLogs = localStorage.getItem(`progressLogs_${currentUser.uid}`);
    if (savedLogs) {
      const parsed = JSON.parse(savedLogs).map((log: any) => ({
        ...log,
        date: new Date(log.date),
      }));
      setProgressLogs(parsed);
    }
  };

  const handleProgressAdded = (newProgress: ProgressLog) => {
    if (!currentUser) return;

    const updatedLogs = [...progressLogs, newProgress].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    
    setProgressLogs(updatedLogs);
    
    // Save to localStorage (in real app, save to Firebase)
    localStorage.setItem(
      `progressLogs_${currentUser.uid}`,
      JSON.stringify(updatedLogs)
    );
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const getProgressStats = () => {
    const weightLogs = progressLogs.filter(log => log.type === 'weight');
    const measurementLogs = progressLogs.filter(log => log.type === 'measurements');
    const symptomLogs = progressLogs.filter(log => log.type === 'symptoms');
    
    const recentWeightLog = weightLogs[0];
    const oldestWeightLog = weightLogs[weightLogs.length - 1];
    
    let weightChange = 0;
    if (recentWeightLog && oldestWeightLog && weightLogs.length > 1) {
      weightChange = recentWeightLog.value! - oldestWeightLog.value!;
    }

    return {
      totalEntries: progressLogs.length,
      weightEntries: weightLogs.length,
      measurementEntries: measurementLogs.length,
      symptomEntries: symptomLogs.length,
      weightChange,
      currentWeight: recentWeightLog?.value || 0,
      daysTracking: progressLogs.length > 0 ? Math.ceil(
        (new Date().getTime() - new Date(progressLogs[progressLogs.length - 1].date).getTime()) 
        / (1000 * 60 * 60 * 24)
      ) : 0,
    };
  };

  const getRecentLogs = (count: number = 5) => {
    return progressLogs.slice(0, count);
  };

  const getLogTypeIcon = (type: string) => {
    switch (type) {
      case 'weight': return '⚖️';
      case 'measurements': return '📏';
      case 'symptoms': return '💜';
      case 'photos': return '📸';
      default: return '📊';
    }
  };

  const stats = getProgressStats();
  const recentLogs = getRecentLogs();

  if (!userProfile) {
    return (
      <Container>
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography variant="h6">Loading your progress data...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h3">
              Progress Tracking
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Monitor your PCOS journey with detailed insights and trends
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setShowLogger(!showLogger)}
            size="large"
          >
            {showLogger ? 'View Progress' : 'Log Progress'}
          </Button>
        </Box>

        {/* Progress Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">
                  {stats.totalEntries}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Entries
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="secondary">
                  {stats.daysTracking}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Days Tracking
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="success.main">
                  {stats.currentWeight > 0 ? `${stats.currentWeight}kg` : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Current Weight
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color={stats.weightChange >= 0 ? 'error.main' : 'success.main'}>
                  {stats.weightChange !== 0 ? `${stats.weightChange > 0 ? '+' : ''}${stats.weightChange.toFixed(1)}kg` : '—'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Weight Change
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {showLogger ? (
          <ProgressLogger onProgressAdded={handleProgressAdded} />
        ) : (
          <Box>
            <Tabs value={activeTab} onChange={handleTabChange} sx={{ mb: 3 }}>
              <Tab
                icon={<Analytics />}
                label="Charts & Trends"
                iconPosition="start"
              />
              <Tab
                icon={<Timeline />}
                label="Recent Logs"
                iconPosition="start"
              />
            </Tabs>

            {activeTab === 0 && (
              <Box>
                <ProgressCharts progressLogs={progressLogs} />
              </Box>
            )}

            {activeTab === 1 && (
              <Box>
                {recentLogs.length > 0 ? (
                  <Grid container spacing={2}>
                    {recentLogs.map((log) => (
                      <Grid item xs={12} key={log.id}>
                        <Card>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography variant="h4">
                                  {getLogTypeIcon(log.type)}
                                </Typography>
                                <Box>
                                  <Typography variant="h6">
                                    {log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {new Date(log.date).toLocaleDateString('en-US', {
                                      weekday: 'long',
                                      year: 'numeric',
                                      month: 'long',
                                      day: 'numeric',
                                    })}
                                  </Typography>
                                </Box>
                              </Box>
                              
                              <Box sx={{ textAlign: 'right' }}>
                                {log.type === 'weight' && log.value && (
                                  <Typography variant="h5">
                                    {log.value} kg
                                  </Typography>
                                )}
                                
                                {log.type === 'measurements' && log.measurements && (
                                  <Box>
                                    {Object.entries(log.measurements).map(([key, value]) => (
                                      value > 0 && (
                                        <Chip
                                          key={key}
                                          label={`${key}: ${value}cm`}
                                          size="small"
                                          sx={{ mr: 0.5, mb: 0.5 }}
                                        />
                                      )
                                    ))}
                                  </Box>
                                )}
                                
                                {log.type === 'symptoms' && log.symptoms && (
                                  <Box>
                                    <Typography variant="body2" color="text.secondary">
                                      {log.symptoms.length} symptom{log.symptoms.length !== 1 ? 's' : ''}
                                    </Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, justifyContent: 'flex-end' }}>
                                      {log.symptoms.slice(0, 3).map((symptom) => (
                                        <Chip
                                          key={symptom}
                                          label={symptom}
                                          size="small"
                                          color="secondary"
                                        />
                                      ))}
                                      {log.symptoms.length > 3 && (
                                        <Chip
                                          label={`+${log.symptoms.length - 3} more`}
                                          size="small"
                                          variant="outlined"
                                        />
                                      )}
                                    </Box>
                                  </Box>
                                )}
                              </Box>
                            </Box>
                            
                            {log.notes && (
                              <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="body2">
                                  "{log.notes}"
                                </Typography>
                              </Box>
                            )}
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <TrendingUp sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No progress logs yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Start tracking your PCOS journey to see meaningful insights and trends
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<Add />}
                      onClick={() => setShowLogger(true)}
                    >
                      Log Your First Entry
                    </Button>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        )}

        {/* PCOS Progress Tips */}
        <Alert severity="info" sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            💡 PCOS Progress Tips
          </Typography>
          <Typography variant="body2">
            • <strong>Be Patient:</strong> PCOS progress can be slower due to insulin resistance and hormonal imbalances
            <br />
            • <strong>Track Symptoms:</strong> Non-scale victories like improved energy and mood are equally important
            <br />
            • <strong>Focus on Trends:</strong> Look at 2-4 week patterns rather than daily changes
            <br />
            • <strong>Celebrate Small Wins:</strong> Every positive change supports your long-term health goals
          </Typography>
        </Alert>
      </Box>
    </Container>
  );
};