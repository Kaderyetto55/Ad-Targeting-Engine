import { useState } from 'react';
import { Button, Box, Typography, Alert, CircularProgress } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface TestEventResponse {
  success: boolean;
  message: string;
  event?: any;
}

export default function TestEventButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TestEventResponse | null>(null);

  const sendTestEvent = async () => {
    setIsLoading(true);
    setResult(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/test-event`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: `test-user-${Date.now()}`,
          eventType: 'stream_view',
          streamMetadata: {
            category: 'FPS',
            gameTitle: 'Valorant',
            streamerId: 'streamer-1',
            viewerCount: 1000,
          },
          geoLocation: 'US',
          deviceInfo: { type: 'desktop', os: 'Windows' },
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        message: `Failed to send test event: ${error instanceof Error ? error.message : 'Unknown error'}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>
        Test Event Pipeline
      </Typography>
      <Button
        variant="contained"
        color="primary"
        startIcon={isLoading ? <CircularProgress size={20} /> : <PlayArrowIcon />}
        onClick={sendTestEvent}
        disabled={isLoading}
        sx={{ mb: 2 }}
      >
        {isLoading ? 'Sending Test Event...' : 'Send Test Event'}
      </Button>
      
      {result && (
        <Alert 
          severity={result.success ? 'success' : 'error'}
          sx={{ mt: 1 }}
        >
          {result.message}
        </Alert>
      )}
    </Box>
  );
} 