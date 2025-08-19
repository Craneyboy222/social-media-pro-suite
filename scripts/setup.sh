#!/bin/bash

# Setup script for initializing the environment

# Update package list and install core dependencies
sudo apt-get update && sudo apt-get install -y curl build-essential

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Setup PostgreSQL
sudo -u postgres psql -c "CREATE USER myapp WITH PASSWORD 'password';"
sudo -u postgres psql -c "CREATE DATABASE myappdb OWNER myapp;"

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install Python and TensorFlow
sudo apt-get install -y python3 python3-pip
pip3 install tensorflow

# Install project dependencies
yarn install

# Setup environment variables
cp .env.example .env

# Generate JWT secret
SECRET=$(openssl rand -base64 32)
echo "JWT_SECRET=$SECRET" >> .env

# Finish setup
echo "Setup complete."
