#!/bin/bash

# Database seeding script

# Load environment variables
source .env

# Run seeders
npx sequelize-cli db:seed:all

# Verify seeding
if [ $? -ne 0 ]; then
  echo "Seeding failed."
  exit 1
fi

echo "Seeding successful."
