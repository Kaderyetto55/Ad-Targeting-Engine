import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, Box, Divider } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CampaignIcon from '@mui/icons-material/Campaign';
import BarChartIcon from '@mui/icons-material/BarChart';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import DarkModeToggle from './DarkModeToggle';

const drawerWidth = 220;

const navItems = [
  { text: 'Dashboard', icon: <DashboardIcon /> },
  { text: 'Campaigns', icon: <CampaignIcon /> },
  { text: 'Analytics', icon: <BarChartIcon /> },
  { text: 'System Health', icon: <HealthAndSafetyIcon /> },
];

export default function Sidebar({ onNav }: { onNav?: (page: string) => void }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <List>
          {navItems.map((item) => (
            <ListItem button key={item.text} onClick={() => onNav?.(item.text)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
        <Divider sx={{ mt: 'auto' }} />
        <Box sx={{ p: 2 }}>
          <DarkModeToggle />
        </Box>
      </Box>
    </Drawer>
  );
} 