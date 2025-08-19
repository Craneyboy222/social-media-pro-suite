#!/bin/bash

# Test script for running unit and integration tests

# Run linting
npm run lint

# Run unit tests with coverage
npm run test:unit -- --coverage

# Run integration tests
npm run test:integration

# Check for any failed tests
if [ $? -ne 0 ]; then
  echo "Tests failed."
  exit 1
fi

echo "All tests passed."
