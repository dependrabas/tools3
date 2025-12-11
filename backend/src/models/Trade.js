import mongoose from 'mongoose';

const tradeSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  buyerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  isBuyerMaker: Boolean
}, { timestamps: true });

tradeSchema.index({ symbol: 1, timestamp: -1 });
tradeSchema.index({ buyerId: 1 });
tradeSchema.index({ sellerId: 1 });

export default mongoose.model('Trade', tradeSchema);
