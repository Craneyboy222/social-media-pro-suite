import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

// File upload service with S3 support
class FileService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3();
  }

  upload = multer({
    storage: multerS3({
      s3: this.s3,
      bucket: process.env.S3_BUCKET_NAME!,
      acl: 'public-read',
      key: function (req, file, cb) {
        cb(null, Date.now().toString() + '-' + file.originalname);
      },
    }),
  });
}

export default new FileService();