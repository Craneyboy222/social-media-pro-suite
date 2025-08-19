/* Environment variables */

import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://username:password@localhost:5432/enterprise_social_app';
export const AWS_REGION = process.env.AWS_REGION || 'us-west-2';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'enterprise-social-app-bucket';