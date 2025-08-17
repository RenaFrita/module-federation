import {
  Box,
  List,
  MenuItem,
  Typography,
  Link as MuiLink,
  Button,
} from '@mui/material';
import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { useBearStore } from '@test/stores';
import { useShallow } from 'zustand/shallow';

const Visits = lazy(() => import('visits_app/Visits'));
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
    <Box sx={{ display: 'flex' }}>
      <List sx={{ bgcolor: 'secondary' }}>
        <MenuItem>
          <MuiLink component={Link} to="/visits">
            Visits
          </MuiLink>
        </MenuItem>
        <MenuItem>
          <MuiLink component={Link} to="/dashboard">
            Dashboard
          </MuiLink>
        </MenuItem>
      </List>
      <Box sx={{ flex: 1, p: 3 }}>
        <Typography variant="h2" sx={{ mb: 3 }}>
          Shell - state {bears}
        </Typography>
        <Button onClick={increasePopulation}>increase</Button>
        <Button onClick={decreasePopulation}>decrease</Button>
        <Routes>
          <Route
            path="/visits"
            element={
              <Suspense fallback={<div>Carregando Visits...</div>}>
                <Visits />
              </Suspense>
            }
          />
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<div>Carregando Dashboard...</div>}>
                <Dashboard />
              </Suspense>
            }
          />
        </Routes>
      </Box>
    </Box>
  );
}

export default App;
