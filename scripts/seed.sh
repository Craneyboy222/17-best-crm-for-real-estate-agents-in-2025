#!/bin/bash

# Database seeding script

# Run seed scripts using Sequelize ORM
npx sequelize-cli db:seed:all

# Notify user
printf "Database seeding complete."
