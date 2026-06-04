import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const LoadingScreen = () => (
  <Box
    sx={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #6c5ce7 0%, #fd79a8 100%)',
      gap: 2,
    }}
  >
    <CircularProgress size={48} sx={{ color: '#fff' }} />
    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 600 }}>
      Loading...
    </Typography>
  </Box>
);

export default LoadingScreen;
