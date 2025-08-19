import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
    Logger.info(`File uploaded to ${bucket}/${key}`);
  } catch (error) {
    Logger.error(`Failed to upload file to ${bucket}/${key}`, error);
  }
};

export const downloadFile = async (bucket: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    Logger.info(`File downloaded from ${bucket}/${key}`);
    return data.Body;
  } catch (error) {
    Logger.error(`Failed to download file from ${bucket}/${key}`, error);
    return null;
  }
};