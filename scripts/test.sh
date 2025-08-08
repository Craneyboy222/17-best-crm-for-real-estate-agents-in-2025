#!/bin/bash

# Test script

# Run unit tests with Jest
yarn test

# Run end-to-end tests with Cypress
yarn run cypress:run

# Notify user
printf "Testing complete."
