const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    destination: {
      id: Number,
      name: String,
      price: Number,
      image: String
    },
    travelers: {
      type: Number,
      required: [true, 'Please specify number of travelers'],
      min: 1
    },
    startDate: {
      type: Date,
      required: [true, 'Please select start date']
    },
    endDate: {
      type: Date,
      required: [true, 'Please select end date']
    },
    totalPrice: {
      type: Number,
      required: true
    },
    specialRequests: String,
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending'
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid'
    },
    stripePaymentId: String,
    confirmationNumber: {
      type: String,
      unique: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  }
);

// Generate confirmation number
bookingSchema.pre('save', async function(next) {
  if (!this.confirmationNumber) {
    this.confirmationNumber = 'EXP-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
