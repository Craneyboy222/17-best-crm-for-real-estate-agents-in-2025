#!/bin/bash

# Deployment script

# Pull the latest changes from the repository
git pull origin main

# Install dependencies
yarn install

# Build the application
yarn build

# Run database migrations
./scripts/migrate.sh

# Restart the application (using PM2 for process management)
pm2 restart all

# Notify user
printf "Deployment complete."
