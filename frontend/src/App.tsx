import { useMemo, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Sidebar from './components/Sidebar';
import LiveEventChart from './components/LiveEventChart';
import EventFeedFilter from './components/EventFeedFilter';
import type { EventFeedFilterState } from './components/EventFeedFilter';
import LiveEventsFeed from './components/LiveEventsFeed';
import TestEventButton from './components/TestEventButton';
import CampaignsPage from './pages/CampaignsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SystemHealthPage from './pages/SystemHealthPage';

function useDarkModeTheme() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          primary: { main: '#1976d2' },
          background: { default: darkMode ? '#181a1b' : '#f4f6fa' },
        },
      }),
    [darkMode],
  );
  return { theme, darkMode, setDarkMode };
}

function App() {
  const { theme, darkMode, setDarkMode } = useDarkModeTheme();
  const [filter, setFilter] = useState<EventFeedFilterState>({ userId: '', eventType: '', search: '' });
  const [page, setPage] = useState('Dashboard');

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
        <CssBaseline />
        <Sidebar onNav={setPage} />
        <Box sx={{ flexGrow: 1, ml: '220px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Toolbar>
              <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                Ad Targeting Engine – Real-Time Dashboard
              </Typography>
            </Toolbar>
          </AppBar>
          <Toolbar />
          <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
            {page === 'Dashboard' && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Box>
                  <TestEventButton />
                </Box>
                <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                  <Box sx={{ flex: '2 1 600px' }}>
                    <LiveEventChart events={[]} /> {/* TODO: Pass live events here if needed */}
                  </Box>
                  <Box sx={{ flex: '1 1 300px' }}>
                    <Box sx={{ bgcolor: '#fff', p: 2, borderRadius: 2, minHeight: 120 }}>
                      <Typography variant="h6">System Health</Typography>
                      <Typography color="text.secondary">All systems nominal.</Typography>
                    </Box>
                  </Box>
                </Box>
                <Box>
                  <EventFeedFilter onFilter={setFilter} />
                  <Box sx={{ bgcolor: '#fff', p: 2, borderRadius: 2, minHeight: 120 }}>
                    <LiveEventsFeed filter={filter} />
                  </Box>
                </Box>
              </Box>
            )}
            {page === 'Campaigns' && <CampaignsPage />}
            {page === 'Analytics' && <AnalyticsPage />}
            {page === 'System Health' && <SystemHealthPage />}
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
