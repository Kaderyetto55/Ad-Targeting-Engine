import { Box, Typography, Grid, Card, CardContent, Chip, List, ListItem, ListItemText } from '@mui/material';

const services = [
  { name: 'API Gateway', status: 'healthy' },
  { name: 'User Profile Service', status: 'healthy' },
  { name: 'Targeting Engine', status: 'healthy' },
  { name: 'Campaign Manager', status: 'healthy' },
  { name: 'Analytics Service', status: 'degraded' },
  { name: 'Privacy Service', status: 'healthy' },
  { name: 'Postgres', status: 'healthy' },
  { name: 'Redis', status: 'healthy' },
  { name: 'WS Gateway', status: 'healthy' },
];

const recentErrors = [
  { time: '12:01:22', message: 'Analytics Service: Slow response detected' },
  { time: '11:58:10', message: 'API Gateway: Rate limit exceeded for IP 1.2.3.4' },
];

function statusColor(status: string) {
  if (status === 'healthy') return 'success';
  if (status === 'degraded') return 'warning';
  return 'error';
}

export default function SystemHealthPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>System Health</Typography>
      <Grid container spacing={3}>
        {services.map((svc) => (
          <Grid item xs={12} sm={6} md={4} key={svc.name}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1">{svc.name}</Typography>
                <Chip label={svc.status} color={statusColor(svc.status)} size="small" />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Recent Errors</Typography>
        <List>
          {recentErrors.map((err, idx) => (
            <ListItem key={idx}>
              <ListItemText primary={err.message} secondary={err.time} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
} 