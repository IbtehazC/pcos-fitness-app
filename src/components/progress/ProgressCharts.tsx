import { useMemo } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Alert,
  useTheme,
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { ProgressLog } from '../../types';
import { TrendingUp, TrendingDown, TrendingFlat } from '@mui/icons-material';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ProgressChartsProps {
  progressLogs: ProgressLog[];
}

export const ProgressCharts = ({ progressLogs }: ProgressChartsProps) => {
  const theme = useTheme();

  const weightData = useMemo(() => {
    const weightLogs = progressLogs
      .filter(log => log.type === 'weight' && log.value)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-30); // Last 30 entries

    if (weightLogs.length === 0) return null;

    const labels = weightLogs.map(log => 
      new Date(log.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      })
    );
    
    const weights = weightLogs.map(log => log.value!);
    
    // Calculate trend
    const firstWeight = weights[0];
    const lastWeight = weights[weights.length - 1];
    const change = lastWeight - firstWeight;
    const percentChange = (change / firstWeight) * 100;

    return {
      labels,
      datasets: [
        {
          label: 'Weight (kg)',
          data: weights,
          borderColor: theme.palette.primary.main,
          backgroundColor: `${theme.palette.primary.main}20`,
          borderWidth: 3,
          pointBackgroundColor: theme.palette.primary.main,
          pointBorderColor: theme.palette.primary.contrastText,
          pointBorderWidth: 2,
          pointRadius: 6,
          tension: 0.4,
          fill: true,
        },
      ],
      trend: {
        change: Math.abs(change),
        percentage: Math.abs(percentChange),
        direction: change > 0 ? 'up' : change < 0 ? 'down' : 'flat',
      },
    };
  }, [progressLogs, theme]);

  const measurementsData = useMemo(() => {
    const measurementLogs = progressLogs
      .filter(log => log.type === 'measurements' && log.measurements)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-10); // Last 10 entries

    if (measurementLogs.length === 0) return null;

    const labels = measurementLogs.map(log =>
      new Date(log.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
    );

    const measurementTypes = ['waist', 'hips', 'chest', 'arms', 'thighs'];
    const colors = [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.success.main,
      theme.palette.warning.main,
      theme.palette.info.main,
    ];

    const datasets = measurementTypes.map((type, index) => ({
      label: type.charAt(0).toUpperCase() + type.slice(1),
      data: measurementLogs.map(log => log.measurements?.[type as keyof typeof log.measurements] || null),
      borderColor: colors[index],
      backgroundColor: `${colors[index]}20`,
      borderWidth: 2,
      pointRadius: 4,
      tension: 0.3,
    })).filter(dataset => dataset.data.some(value => value !== null));

    return { labels, datasets };
  }, [progressLogs, theme]);

  const symptomsData = useMemo(() => {
    const symptomLogs = progressLogs
      .filter(log => log.type === 'symptoms' && log.symptoms)
      .slice(-20); // Last 20 entries

    if (symptomLogs.length === 0) return null;

    // Count symptom frequency
    const symptomCounts: { [key: string]: number } = {};
    symptomLogs.forEach(log => {
      log.symptoms?.forEach(symptom => {
        symptomCounts[symptom] = (symptomCounts[symptom] || 0) + 1;
      });
    });

    // Get top 8 most frequent symptoms
    const topSymptoms = Object.entries(symptomCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8);

    if (topSymptoms.length === 0) return null;

    return {
      labels: topSymptoms.map(([symptom]) => symptom),
      datasets: [
        {
          label: 'Frequency',
          data: topSymptoms.map(([, count]) => count),
          backgroundColor: [
            `${theme.palette.error.main}80`,
            `${theme.palette.warning.main}80`,
            `${theme.palette.info.main}80`,
            `${theme.palette.success.main}80`,
            `${theme.palette.primary.main}80`,
            `${theme.palette.secondary.main}80`,
            `${theme.palette.error.light}80`,
            `${theme.palette.warning.light}80`,
          ],
          borderColor: [
            theme.palette.error.main,
            theme.palette.warning.main,
            theme.palette.info.main,
            theme.palette.success.main,
            theme.palette.primary.main,
            theme.palette.secondary.main,
            theme.palette.error.light,
            theme.palette.warning.light,
          ],
          borderWidth: 2,
        },
      ],
    };
  }, [progressLogs, theme]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: theme.palette.background.paper,
        titleColor: theme.palette.text.primary,
        bodyColor: theme.palette.text.primary,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
      },
    },
    scales: {
      x: {
        grid: {
          color: theme.palette.divider,
        },
        ticks: {
          color: theme.palette.text.secondary,
        },
      },
      y: {
        grid: {
          color: theme.palette.divider,
        },
        ticks: {
          color: theme.palette.text.secondary,
        },
      },
    },
  };

  const getTrendIcon = (direction: string) => {
    switch (direction) {
      case 'up': return <TrendingUp color="error" />;
      case 'down': return <TrendingDown color="success" />;
      default: return <TrendingFlat color="info" />;
    }
  };

  const getTrendColor = (direction: string) => {
    switch (direction) {
      case 'up': return 'error';
      case 'down': return 'success';
      default: return 'info';
    }
  };

  if (progressLogs.length === 0) {
    return (
      <Alert severity="info">
        <Typography variant="body1">
          Start logging your progress to see insightful charts and trends!
        </Typography>
      </Alert>
    );
  }

  return (
    <Grid container spacing={3}>
      {/* Weight Trend */}
      {weightData && (
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Weight Progress</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {getTrendIcon(weightData.trend.direction)}
                  <Chip
                    label={`${weightData.trend.change.toFixed(1)}kg (${weightData.trend.percentage.toFixed(1)}%)`}
                    color={getTrendColor(weightData.trend.direction) as any}
                    size="small"
                  />
                </Box>
              </Box>
              <Box sx={{ height: 300 }}>
                <Line data={weightData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      )}

      {/* Weight Summary */}
      {weightData && (
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Weight Summary
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Current Weight
                  </Typography>
                  <Typography variant="h4">
                    {weightData.datasets[0].data.slice(-1)[0]} kg
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Change
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {getTrendIcon(weightData.trend.direction)}
                    <Typography variant="h6">
                      {weightData.trend.change.toFixed(1)} kg
                    </Typography>
                  </Box>
                </Box>
                <Alert severity="info" sx={{ fontSize: '0.75rem' }}>
                  💡 PCOS weight can fluctuate due to hormones and insulin resistance. 
                  Focus on the overall trend rather than daily changes.
                </Alert>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      )}

      {/* Body Measurements */}
      {measurementsData && (
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Body Measurements Progress
              </Typography>
              <Box sx={{ height: 300 }}>
                <Line data={measurementsData} options={chartOptions} />
              </Box>
              <Alert severity="info" sx={{ mt: 2 }}>
                📏 Body measurements can be more reliable than weight for tracking progress, 
                especially when building muscle through strength training.
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      )}

      {/* Symptom Frequency */}
      {symptomsData && (
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                PCOS Symptom Frequency
              </Typography>
              <Box sx={{ height: 300 }}>
                <Bar data={symptomsData} options={chartOptions} />
              </Box>
              <Alert severity="warning" sx={{ mt: 2 }}>
                🩺 Share this symptom data with your healthcare provider to optimize your PCOS treatment plan. 
                Tracking patterns can help identify triggers and effective interventions.
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      )}
    </Grid>
  );
};