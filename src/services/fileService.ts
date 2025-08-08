import AWS from 'aws-sdk';
import fs from 'fs';

const s3 = new AWS.S3();

// Function to upload file
export const uploadFile = (filePath: string, bucketName: string, key: string) => {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: data
    };
    s3.upload(params, (s3Err, data) => {
      if (s3Err) {
        console.error('Error uploading file:', s3Err);
        return;
      }
      console.log(`File uploaded successfully at ${data.Location}`);
    });
  });
};