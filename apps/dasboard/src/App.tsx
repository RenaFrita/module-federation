import { Box, Button, Typography } from '@mui/material';
import { useBearStore } from '@test/stores';
import { Link } from 'react-router-dom';
import { useShallow } from 'zustand/shallow';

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
        Dashboard - state {bears}
      </Typography>
      <Button onClick={increasePopulation}>increase</Button>
      <Button onClick={decreasePopulation}>decrease</Button>
    </Box>
  );
}

export default App;
