import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  symbol: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['BUY', 'SELL'],
    required: true
  },
  side: {
    type: String,
    enum: ['LIMIT', 'MARKET'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  price: Number,
  status: {
    type: String,
    enum: ['PENDING', 'ACTIVE', 'FILLED', 'PARTIALLY_FILLED', 'CANCELLED'],
    default: 'PENDING'
  },
  filledQuantity: {
    type: Number,
    default: 0
  },
  filledPrice: Number,
  totalCost: Number,
  fee: Number,
  timestamp: {
    type: Date,
    default: Date.now
  },
  closedAt: Date
}, { timestamps: true });

orderSchema.index({ userId: 1, symbol: 1 });
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ symbol: 1, createdAt: -1 });

export default mongoose.model('Order', orderSchema);
