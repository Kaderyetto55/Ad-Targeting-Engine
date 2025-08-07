import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Typography from '@mui/material/Typography';

interface UserEvent {
  timestamp: number;
  [key: string]: any;
}

export default function LiveEventChart({ events }: { events: UserEvent[] }) {
  // Group events by minute for the last 10 minutes
  const data = useMemo(() => {
    const now = Date.now();
    const buckets: Record<string, number> = {};
    for (let i = 9; i >= 0; i--) {
      const t = new Date(now - i * 60 * 1000);
      const label = t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      buckets[label] = 0;
    }
    events.forEach((e) => {
      const d = new Date(e.timestamp);
      const label = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      if (label in buckets) buckets[label]++;
    });
    return Object.entries(buckets).map(([minute, count]) => ({ minute, count }));
  }, [events]);

  return (
    <>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Live Event Rate (last 10 min)
      </Typography>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="minute" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#1976d2" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </>
  );
} 