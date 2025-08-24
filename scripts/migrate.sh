#!/bin/bash

# Database migration script for the enterprise application

# Navigate into the project directory
cd /path/to/project

# Run database migrations
npx sequelize-cli db:migrate

# Migration completed
echo "Database migrations completed successfully!"