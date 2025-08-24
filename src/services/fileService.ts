import AWS from 'aws-sdk';
import fs from 'fs';
import logger from '../utils/logger';

const s3 = new AWS.S3();

class FileService {
  async uploadFile(filePath: string, bucketName: string): Promise<any> {
    try {
      const fileContent = fs.readFileSync(filePath);
      const params = {
        Bucket: bucketName,
        Key: filePath,
        Body: fileContent
      };
      const data = await s3.upload(params).promise();
      logger.info('File uploaded successfully');
      return data;
    } catch (error) {
      logger.error('Error uploading file: ', error);
      throw error;
    }
  }

  async deleteFile(fileKey: string, bucketName: string): Promise<any> {
    try {
      const params = {
        Bucket: bucketName,
        Key: fileKey
      };
      const data = await s3.deleteObject(params).promise();
      logger.info('File deleted successfully');
      return data;
    } catch (error) {
      logger.error('Error deleting file: ', error);
      throw error;
    }
  }
}

export default new FileService();