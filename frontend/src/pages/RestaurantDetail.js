import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Grid, Card, CardContent, CardMedia, Button, Box, Chip } from '@mui/material';
import { Add, Remove } from '@mui/icons-material';
import axios from 'axios';

const RestaurantDetail = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurantDetails();
    fetchMenuItems();
  }, [id]);

  const fetchRestaurantDetails = async () => {
    try {
      const response = await axios.get(`/api/restaurants/${id}`);
      setRestaurant(response.data);
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    }
  };

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(`/api/menu/restaurant/${id}`);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateCart = (itemId, quantity) => {
    setCart(prev => ({
      ...prev,
      [itemId]: quantity > 0 ? quantity : undefined
    }));
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + (qty || 0), 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [itemId, qty]) => {
      const item = menuItems.find(item => item._id === itemId);
      return sum + (item ? item.price * qty : 0);
    }, 0);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {restaurant && (
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            {restaurant.name}
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            {restaurant.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            {restaurant.cuisine?.map((type, index) => (
              <Chip key={index} label={type} />
            ))}
          </Box>
        </Box>
      )}

      <Typography variant="h4" component="h2" gutterBottom>
        Menu
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Grid container spacing={2}>
            {menuItems.map((item) => (
              <Grid item xs={12} key={item._id}>
                <Card>
                  <Box sx={{ display: 'flex' }}>
                    <CardContent sx={{ flex: 1 }}>
                      <Typography variant="h6" component="h3">
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" paragraph>
                        {item.description}
                      </Typography>
                      <Typography variant="h6" color="primary">
                        ${item.price}
                      </Typography>
                      {item.isVegetarian && (
                        <Chip label="Vegetarian" size="small" color="success" sx={{ mt: 1 }} />
                      )}
                    </CardContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
                      <CardMedia
                        component="img"
                        sx={{ width: 120, height: 120, mb: 2 }}
                        image={item.image || 'https://via.placeholder.com/120x120?text=Food'}
                        alt={item.name}
                      />
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button
                          size="small"
                          onClick={() => updateCart(item._id, (cart[item._id] || 0) - 1)}
                          disabled={!cart[item._id]}
                        >
                          <Remove />
                        </Button>
                        <Typography>{cart[item._id] || 0}</Typography>
                        <Button
                          size="small"
                          onClick={() => updateCart(item._id, (cart[item._id] || 0) + 1)}
                        >
                          <Add />
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ position: 'sticky', top: 20 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Your Order
              </Typography>
              {getTotalItems() === 0 ? (
                <Typography color="text.secondary">
                  Your cart is empty
                </Typography>
              ) : (
                <>
                  <Typography variant="body2" gutterBottom>
                    {getTotalItems()} items
                  </Typography>
                  <Typography variant="h6" gutterBottom>
                    Total: ${getTotalPrice().toFixed(2)}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                  >
                    Proceed to Checkout
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RestaurantDetail;