#!/bin/bash

# Setup script for the enterprise application

# Update package lists
sudo apt-get update

# Install required packages
sudo apt-get install -y nodejs npm postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2

# Clone the repository
# git clone <repository-url>

# Navigate into the project directory
cd /path/to/project

# Install Node.js dependencies
npm install

# Setup environment variables
cp .env.example .env

# Start PostgreSQL service
sudo service postgresql start

# Create database and user
sudo -u postgres psql -c "CREATE USER app_user WITH PASSWORD 'securepassword';"
sudo -u postgres psql -c "CREATE DATABASE app_db OWNER app_user;"

# Run migrations and seed database
./scripts/migrate.sh
./scripts/seed.sh

# Build the frontend
./scripts/build.sh

# Start the application
pm2 start server.js --name "enterprise-app"

# Save PM2 process list
pm2 save

# Setup done
echo "Setup completed successfully!"