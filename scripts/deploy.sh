#!/bin/bash

# Deployment script for deploying the application

# Ensure that the environment variables are set
source .env

# Build the application
./scripts/build.sh

# Push the Docker image to the container registry
docker build -t myapp:latest .
docker tag myapp:latest myregistry/myapp:latest
docker push myregistry/myapp:latest

# Deploy using AWS Elastic Beanstalk
aws elasticbeanstalk create-application-version --application-name myapp --version-label v1 --source-bundle S3Bucket=myapp-bucket, S3Key=myapp.zip
aws elasticbeanstalk update-environment --environment-name myapp-env --version-label v1

echo "Deployment complete."
