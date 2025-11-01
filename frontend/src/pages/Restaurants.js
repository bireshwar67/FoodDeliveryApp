import React, { useState, useEffect } from 'react';
import { Container, Grid, Card, CardContent, CardMedia, Typography, Chip, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { Star, AccessTime, LocalShipping } from '@mui/icons-material';
import axios from 'axios';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await axios.get('/api/restaurants');
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography>Loading restaurants...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Restaurants
      </Typography>
      
      <Grid container spacing={3}>
        {restaurants.map((restaurant) => (
          <Grid item xs={12} sm={6} md={4} key={restaurant._id}>
            <Card 
              component={Link} 
              to={`/restaurant/${restaurant._id}`}
              sx={{ 
                textDecoration: 'none', 
                height: '100%',
                '&:hover': { transform: 'translateY(-4px)' },
                transition: 'transform 0.2s'
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={restaurant.image || 'https://via.placeholder.com/300x200?text=Restaurant'}
                alt={restaurant.name}
              />
              <CardContent>
                <Typography variant="h6" component="h2" gutterBottom>
                  {restaurant.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {restaurant.description}
                </Typography>
                
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                  {restaurant.cuisine?.map((type, index) => (
                    <Chip key={index} label={type} size="small" />
                  ))}
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Star sx={{ fontSize: 16, color: 'gold' }} />
                    <Typography variant="body2">{restaurant.rating || 'New'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AccessTime sx={{ fontSize: 16 }} />
                    <Typography variant="body2">{restaurant.deliveryTime || '30-45 min'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LocalShipping sx={{ fontSize: 16 }} />
                    <Typography variant="body2">${restaurant.deliveryFee || 0}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Restaurants;