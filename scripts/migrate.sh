#!/bin/bash

# Database migration script

# Run migration scripts using Sequelize ORM
npx sequelize-cli db:migrate

# Notify user
printf "Database migration complete."
