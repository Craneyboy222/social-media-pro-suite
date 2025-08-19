#!/bin/bash

# Database migration script

# Load environment variables
source .env

# Run migrations
npx sequelize-cli db:migrate

# Verify migrations
if [ $? -ne 0 ]; then
  echo "Migration failed."
  exit 1
fi

echo "Migration successful."
