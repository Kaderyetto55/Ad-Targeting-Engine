import { useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip, Button } from '@mui/material';
import Grid from '@mui/material/Grid';

const mockCampaigns = [
  { id: '1', name: 'Spring Sale', status: 'active', budget: 5000, impressions: 12000 },
  { id: '2', name: 'Game Launch', status: 'paused', budget: 2000, impressions: 3000 },
  { id: '3', name: 'Brand Awareness', status: 'active', budget: 10000, impressions: 25000 },
];

export default function CampaignsPage() {
  const [campaigns] = useState(mockCampaigns);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5">Campaigns</Typography>
        <Button variant="contained" color="primary">Create Campaign</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Budget</TableCell>
              <TableCell>Impressions</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {campaigns.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.name}</TableCell>
                <TableCell>
                  <Chip label={c.status} color={c.status === 'active' ? 'success' : 'default'} size="small" />
                </TableCell>
                <TableCell>${c.budget.toLocaleString()}</TableCell>
                <TableCell>{c.impressions.toLocaleString()}</TableCell>
                <TableCell>
                  <Button size="small">Edit</Button>
                  <Button size="small" color="secondary">Pause</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
} 