import { Box, Button, Typography } from '@mui/material';
import { useBearStore } from '@test/stores';
import { lazy } from 'react';
import { Link } from 'react-router-dom';
import { useShallow } from 'zustand/shallow';

const Dashboard = lazy(() => import('dashboard_app/Dashboard'));

export function App() {
  const { bears, increasePopulation, decreasePopulation } = useBearStore(
    useShallow((state) => ({
      bears: state.bears,
      increasePopulation: state.increasePopulation,
      decreasePopulation: state.decreasePopulation,
    }))
  );

  return (
    <Box>
      <Typography variant="h2" sx={{ mb: 3 }}>
        Visits - state {bears}
      </Typography>
      <Button onClick={increasePopulation}>increase</Button>
      <Button onClick={decreasePopulation}>decrease</Button>
      <Box>
        <Typography variant="h3">Nested Micro front end</Typography>
        <Dashboard />
      </Box>
    </Box>
  );
}

export default App;
