import { useState } from 'react';
import { Box, TextField, MenuItem } from '@mui/material';
import Grid from '@mui/material/Grid';

const eventTypes = [
  '',
  'stream_view',
  'ad_click',
  'channel_follow',
  'chat_message',
];

export interface EventFeedFilterState {
  userId: string;
  eventType: string;
  search: string;
}

export default function EventFeedFilter({ onFilter }: { onFilter: (f: EventFeedFilterState) => void }) {
  const [filter, setFilter] = useState<EventFeedFilterState>({ userId: '', eventType: '', search: '' });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    const next = { ...filter, [name]: value };
    setFilter(next);
    onFilter(next);
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={4}>
          <TextField
            label="User ID"
            name="userId"
            value={filter.userId}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Event Type"
            name="eventType"
            value={filter.eventType}
            onChange={handleChange}
            select
            fullWidth
            size="small"
          >
            {eventTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type || 'All'}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Search"
            name="search"
            value={filter.search}
            onChange={handleChange}
            fullWidth
            size="small"
          />
        </Grid>
      </Grid>
    </Box>
  );
} 