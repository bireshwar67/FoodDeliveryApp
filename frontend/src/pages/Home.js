import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import { Restaurant, DeliveryDining, Payment } from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      icon: <Restaurant sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Wide Selection',
      description: 'Choose from hundreds of restaurants and cuisines'
    },
    {
      icon: <DeliveryDining sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Fast Delivery',
      description: 'Get your food delivered in 30 minutes or less'
    },
    {
      icon: <Payment sx={{ fontSize: 60, color: 'primary.main' }} />,
      title: 'Easy Payment',
      description: 'Secure and convenient payment options'
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Delicious Food Delivered
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Order from your favorite restaurants and get it delivered to your doorstep
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/restaurants"
          sx={{ mt: 3, px: 4, py: 2 }}
        >
          Order Now
        </Button>
      </Box>

      <Grid container spacing={4} sx={{ py: 8 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ textAlign: 'center', height: '100%' }}>
              <CardContent sx={{ p: 4 }}>
                {feature.icon}
                <Typography variant="h5" component="h3" gutterBottom sx={{ mt: 2 }}>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;