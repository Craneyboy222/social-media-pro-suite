#!/bin/bash

# Build script for compiling the frontend and backend

# Clean previous builds
rm -rf build/

# Build the frontend
cd frontend
npm install
npm run build
cd ..

# Build the backend
cd backend
npm install
npm run build
cd ..

# Compile the Docker image
docker build -t myapp:latest .

# Verify build
if [ $? -ne 0 ]; then
  echo "Build failed."
  exit 1
fi

echo "Build successful."
