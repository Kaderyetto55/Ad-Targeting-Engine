import { Box, Typography, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const impressionsData = [
  { day: 'Mon', impressions: 1200 },
  { day: 'Tue', impressions: 2100 },
  { day: 'Wed', impressions: 800 },
  { day: 'Thu', impressions: 1600 },
  { day: 'Fri', impressions: 2400 },
  { day: 'Sat', impressions: 1800 },
  { day: 'Sun', impressions: 900 },
];

const clicksData = [
  { day: 'Mon', clicks: 120 },
  { day: 'Tue', clicks: 210 },
  { day: 'Wed', clicks: 80 },
  { day: 'Thu', clicks: 160 },
  { day: 'Fri', clicks: 240 },
  { day: 'Sat', clicks: 180 },
  { day: 'Sun', clicks: 90 },
];

const conversionsData = [
  { day: 'Mon', conversions: 12 },
  { day: 'Tue', conversions: 21 },
  { day: 'Wed', conversions: 8 },
  { day: 'Thu', conversions: 16 },
  { day: 'Fri', conversions: 24 },
  { day: 'Sat', conversions: 18 },
  { day: 'Sun', conversions: 9 },
];

export default function AnalyticsPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Analytics</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1">Impressions</Typography>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={impressionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="impressions" stroke="#1976d2" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1">Clicks</Typography>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={clicksData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="clicks" fill="#43a047" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1">Conversions</Typography>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={conversionsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="conversions" stroke="#f50057" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
} 