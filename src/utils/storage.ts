import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export function uploadToS3(bucketName: string, key: string, body: Buffer) {
  return s3.upload({ Bucket: bucketName, Key: key, Body: body }).promise();
}

export function downloadFromS3(bucketName: string, key: string) {
  return s3.getObject({ Bucket: bucketName, Key: key }).promise();
}