import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';

const HomeScreen = ({ navigation }) => {
  const features = [
    {
      icon: 'restaurant',
      title: 'Wide Selection',
      description: 'Choose from hundreds of restaurants',
    },
    {
      icon: 'delivery-dining',
      title: 'Fast Delivery',
      description: 'Get your food in 30 minutes',
    },
    {
      icon: 'payment',
      title: 'Easy Payment',
      description: 'Secure payment options',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Delicious Food Delivered</Text>
        <Text style={styles.heroSubtitle}>
          Order from your favorite restaurants and get it delivered to your doorstep
        </Text>
        <TouchableOpacity
          style={styles.orderButton}
          onPress={() => navigation.navigate('Restaurants')}
        >
          <Text style={styles.orderButtonText}>Order Now</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <Icon name={feature.icon} size={60} color="#ff6b35" />
            <Text style={styles.featureTitle}>{feature.title}</Text>
            <Text style={styles.featureDescription}>{feature.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  hero: {
    padding: 40,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#2c3e50',
  },
  heroSubtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#6c757d',
    marginBottom: 32,
    lineHeight: 24,
  },
  orderButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  featuresContainer: {
    padding: 20,
  },
  featureCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    color: '#2c3e50',
  },
  featureDescription: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6c757d',
  },
});

export default HomeScreen;