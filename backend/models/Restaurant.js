const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  image: String,
  cuisine: [String],
  address: {
    street: String,
    city: String,
    zipCode: String
  },
  phone: String,
  rating: { type: Number, default: 0 },
  deliveryTime: String,
  deliveryFee: { type: Number, default: 0 },
  minimumOrder: { type: Number, default: 0 },
  isOpen: { type: Boolean, default: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);