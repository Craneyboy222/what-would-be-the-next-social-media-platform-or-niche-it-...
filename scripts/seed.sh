#!/bin/bash

# Database seeding script for the enterprise application

# Navigate into the project directory
cd /path/to/project

# Run database seeders
npx sequelize-cli db:seed:all

# Seeding completed
echo "Database seeding completed successfully!"