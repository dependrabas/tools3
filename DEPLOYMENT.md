# Deployment Guide

## 🚀 Deploying to Production

### Prerequisites
- Node.js v16+
- MongoDB (Atlas or self-hosted)
- Server/VPS or Cloud Platform
- Domain name (optional but recommended)

## Option 1: Heroku Deployment

### Backend Deployment to Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   cd backend
   heroku create binance-clone-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=<your_mongodb_uri>
   heroku config:set JWT_SECRET=<secure_random_string>
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

### Frontend Deployment to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy Frontend**
   ```bash
   cd frontend
   vercel
   ```

3. **Configure API URL**
   Create `.env.production` in frontend:
   ```
   VITE_API_URL=https://binance-clone-api.herokuapp.com
   ```

## Option 2: DigitalOcean Deployment

### 1. Create Droplet
- Create Ubuntu 20.04 LTS droplet
- SSH into droplet

### 2. Install Dependencies
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
sudo apt install -y mongodb

# Install PM2 (process manager)
sudo npm install -g pm2
```

### 3. Clone and Setup
```bash
git clone <your-repo-url>
cd binance-clone

# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install
cd ..

# Build frontend
cd frontend
npm run build
cd ..
```

### 4. Configure Environment
```bash
# Backend .env
cd backend
nano .env
# Add production MongoDB URI and other configs
```

### 5. Start with PM2
```bash
cd backend
pm2 start npm --name "binance-api" -- start
pm2 startup
pm2 save
```

### 6. Setup Reverse Proxy with Nginx
```bash
sudo apt install -y nginx

# Create config
sudo nano /etc/nginx/sites-available/binance-clone

# Add this config:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/binance-clone /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 7. Setup SSL Certificate
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Option 3: AWS Deployment

### EC2 + RDS + S3 Setup

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - Security group: Allow ports 80, 443, 22

2. **Setup RDS MongoDB**
   - Create MongoDB cluster
   - Get connection string

3. **Deploy Application**
   ```bash
   # Connect to EC2
   ssh -i key.pem ubuntu@instance-ip
   
   # Follow DigitalOcean steps above
   ```

4. **Setup S3 for Assets**
   - Create S3 bucket
   - Configure CORS
   - Update frontend to use S3 URLs

5. **Setup CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Use SSL certificate

## Docker Deployment

### Build Docker Images

1. **Backend Dockerfile**
   ```dockerfile
   FROM node:16-alpine

   WORKDIR /app

   COPY package*.json ./
   RUN npm install --production

   COPY . .

   EXPOSE 5000

   CMD ["npm", "start"]
   ```

2. **Frontend Dockerfile**
   ```dockerfile
   FROM node:16-alpine as build

   WORKDIR /app

   COPY package*.json ./
   RUN npm install

   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/nginx.conf

   EXPOSE 80

   CMD ["nginx", "-g", "daemon off;"]
   ```

3. **Docker Compose**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

## Performance Optimization

### Backend Optimization
```javascript
// Implement caching
const redis = require('redis');
const cache = redis.createClient();

// Enable compression
const compression = require('compression');
app.use(compression());

// Rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

### Frontend Optimization
- Enable code splitting
- Implement lazy loading
- Optimize images
- Use CDN for assets
- Enable gzip compression

## Monitoring & Logging

### Setup Monitoring
```bash
# Install PM2 Plus
pm2 install pm2-auto-pull

# Setup monitoring
pm2 plus
```

### Log Aggregation
- Use CloudWatch (AWS)
- Use Papertrail
- Use Elastic Stack (ELK)

## Database Backup

### MongoDB Backup
```bash
# Local backup
mongodump --uri "mongodb://user:pass@host:27017/binance-clone" --out ./backup

# Restore
mongorestore ./backup
```

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set strong environment variables
- [ ] Enable CORS properly
- [ ] Implement rate limiting
- [ ] Use environment-specific configs
- [ ] Enable database authentication
- [ ] Regular security updates
- [ ] Implement logging and monitoring
- [ ] Setup backups
- [ ] Use strong JWT secrets

## Troubleshooting

### Application won't start
```bash
# Check logs
pm2 logs binance-api

# Check processes
pm2 list
```

### High memory usage
```bash
# Profile application
pm2 profile start
pm2 profile stop
```

### Database connection issues
```bash
# Test connection
mongo <connection_string>
```

## Performance Metrics to Monitor

- Response times
- Database query time
- Memory usage
- CPU usage
- Error rates
- User sessions
- API response codes

## Scaling Strategies

1. **Horizontal Scaling**
   - Load balancer (nginx, HAProxy)
   - Multiple server instances
   - Docker Swarm or Kubernetes

2. **Database Scaling**
   - MongoDB replica sets
   - Read replicas
   - Sharding

3. **Caching Layer**
   - Redis for session store
   - MongoDB cache
   - CDN for static assets

---

Choose the deployment option that best fits your needs and infrastructure!
