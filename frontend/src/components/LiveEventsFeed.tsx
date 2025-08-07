import { useEffect, useState, useMemo } from 'react';
import { io, Socket } from 'socket.io-client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import type { EventFeedFilterState } from './EventFeedFilter';

interface UserEvent {
  userId: string;
  eventType: string;
  timestamp: number;
  [key: string]: any;
}

const SOCKET_URL = import.meta.env.VITE_WS_URL || 'http://localhost:4000';

export default function LiveEventsFeed({ filter }: { filter: EventFeedFilterState }) {
  const [events, setEvents] = useState<UserEvent[]>([]);

  useEffect(() => {
    const socket: Socket = io(SOCKET_URL, { transports: ['websocket'] });
    socket.on('user_event', (event: UserEvent) => {
      setEvents((prev) => [event, ...prev].slice(0, 50)); // keep last 50 events
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (filter.userId && !e.userId.includes(filter.userId)) return false;
      if (filter.eventType && e.eventType !== filter.eventType) return false;
      if (filter.search) {
        const s = filter.search.toLowerCase();
        return (
          e.userId.toLowerCase().includes(s) ||
          e.eventType.toLowerCase().includes(s) ||
          JSON.stringify(e).toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [events, filter]);

  return (
    <Box>
      {filtered.length === 0 ? (
        <Typography color="text.secondary">No live events yet.</Typography>
      ) : (
        <List dense>
          {filtered.map((event, idx) => (
            <ListItem key={event.timestamp + '-' + idx} divider>
              <ListItemText
                primary={`[${new Date(event.timestamp).toLocaleTimeString()}] ${event.eventType}`}
                secondary={`User: ${event.userId}`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
} 