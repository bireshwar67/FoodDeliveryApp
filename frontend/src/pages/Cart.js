import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const Cart = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Shopping Cart
      </Typography>
      
      <Paper sx={{ p: 3 }}>
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            Your cart is empty
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add items from restaurants to see them here
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Cart;