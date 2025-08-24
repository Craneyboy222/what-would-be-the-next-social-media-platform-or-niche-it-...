#!/bin/bash

# Deployment script for the enterprise application

# Pull latest changes from the repository
git pull origin main

# Navigate into the project directory
cd /path/to/project

# Install Node.js dependencies
npm install

# Run database migrations
./scripts/migrate.sh

# Build the frontend
./scripts/build.sh

# Restart the application using PM2
pm2 restart enterprise-app

# Deployment completed
echo "Deployment completed successfully!"