#!/bin/bash

# Setup script

# Ensure we have the latest package information
sudo apt update

# Install node and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Create a database and user
sudo -u postgres psql -c "CREATE DATABASE real_estate_crm;"
sudo -u postgres psql -c "CREATE USER crm_user WITH ENCRYPTED PASSWORD 'secure_password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE real_estate_crm TO crm_user;"

# Install necessary npm packages
yarn install

# Setup environment variables
cp .env.example .env

# Notify user
printf "Setup complete. Please configure your .env file."
