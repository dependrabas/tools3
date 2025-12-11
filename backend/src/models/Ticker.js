import mongoose from 'mongoose';

const tickerSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    unique: true
  },
  name: String,
  image: String,
  currentPrice: {
    type: Number,
    required: true
  },
  priceChange24h: Number,
  priceChangePercent24h: Number,
  high24h: Number,
  low24h: Number,
  volume24h: Number,
  marketCap: Number,
  circulating: Number,
  totalSupply: Number,
  ath: Number,
  atl: Number,
  lastUpdate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

tickerSchema.index({ symbol: 1 });

export default mongoose.model('Ticker', tickerSchema);
