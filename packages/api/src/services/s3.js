import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const createPresignedUrlWithClient = ({
  region, Bucket, Key, ContentType,
}) => {
  const client = new S3Client({
    region,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  const command = new PutObjectCommand({
    Bucket,
    Key,
    ContentType,
  });

  return getSignedUrl(client, command, { expiresIn: 3600 });
};

const signS3 = async (req, res) => {
  const fileName = req.query['file-name'] || req.query.key;
  const fileType = req.query['file-type'];

  if (!fileName) {
    return res.status(400).json({ error: 'Missing file name parameter' });
  }

  if (!fileType) {
    return res.status(400).json({ error: 'Missing file type parameter' });
  }

  const s3Params = {
    region: 'us-east-1',
    Bucket: process.env.S3_BUCKET_NAME,
    Key: fileName,
    ContentType: fileType,
  };

  console.log('S3 Params:', {
    ...s3Params,
    secretKey: process.env.AWS_SECRET_ACCESS_KEY ? 'present' : 'missing',
    accessKey: process.env.AWS_ACCESS_KEY_ID ? 'present' : 'missing',
  });

  try {
    const clientURL = await createPresignedUrlWithClient(s3Params);
    const returnData = {
      signedRequest: clientURL,
      url: `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/${fileName}`,
    };

    return res.json(returnData);
  } catch (error) {
    console.error('S3 signing error:', error);
    return res.status(422).json({ error: 'Failed to sign S3 URL' });
  }
};

export default signS3;
