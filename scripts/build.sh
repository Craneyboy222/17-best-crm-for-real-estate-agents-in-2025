#!/bin/bash

# Build script

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend
cd backend
npm run build
cd ..

# Notify user
printf "Build complete."
