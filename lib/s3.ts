import { live } from './environment';
import {
  HeadObjectCommand,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { createS3Client, getBucketConfig } from '@/lib/aws-config';

function shouldServeInline(contentType: string): boolean {
  return (
    (contentType?.startsWith?.('image/') && contentType !== 'image/svg+xml') ||
    contentType?.startsWith?.('video/') ||
    contentType?.startsWith?.('audio/')
  );
}

function safeName(name: string) {
  return String(name ?? 'fichier').replace(/[^a-zA-Z0-9._-]/g, '_');
}

export async function generatePresignedUploadUrl(
  fileName: string,
  contentType: string,
  isPublic = false,
  size?: number,
) {
  const { bucketName, folderPrefix } = getBucketConfig();
  const cloud_storage_path = isPublic
    ? `${folderPrefix}public/uploads/${crypto.randomUUID()}-${safeName(fileName)}`
    : `${folderPrefix}uploads/${crypto.randomUUID()}-${safeName(fileName)}`;
  if (!live) throw new Error('Storage disabled');
  const client = createS3Client();
  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: cloud_storage_path,
    ContentType: contentType,
    ContentLength: size,
  });
  const uploadUrl = await getSignedUrl(client, command, {
    expiresIn: 300,
    signableHeaders: new Set(['content-type', 'content-length']),
  });
  return { uploadUrl, cloud_storage_path };
}

export async function getFileUrl(cloud_storage_path: string, contentType: string, isPublic: boolean) {
  if (!validDocumentKey(cloud_storage_path)) throw new Error('Invalid storage key');
  const { bucketName } = getBucketConfig();
  if (isPublic) {
    const region = process.env.AWS_REGION ?? 'us-east-1';
    return `https://${bucketName}.s3.${region}.amazonaws.com/${(cloud_storage_path ?? '').split('/').map(encodeURIComponent).join('/')}`;
  }
  if (!live) throw new Error('Storage disabled');
  const client = createS3Client();
  const command = new GetObjectCommand({
    Bucket: bucketName,
    Key: cloud_storage_path,
    ResponseContentDisposition: shouldServeInline(contentType ?? '') ? 'inline' : 'attachment',
  });
  return getSignedUrl(client, command, { expiresIn: 300 });
}

export async function deleteFile(cloud_storage_path: string) {
  if (!validDocumentKey(cloud_storage_path)) throw new Error('Invalid storage key');
  const { bucketName } = getBucketConfig();
  if (!live) throw new Error('Storage disabled');
  const client = createS3Client();
  await client.send(new DeleteObjectCommand({ Bucket: bucketName, Key: cloud_storage_path }));
}

export function validDocumentKey(path: string) {
  const { folderPrefix } = getBucketConfig();
  return (
    path.startsWith(folderPrefix) &&
    /^(public\/)?uploads\/[a-zA-Z0-9._-]{1,220}$/.test(path.slice(folderPrefix.length))
  );
}

export function validUpload(type: string, size: number) {
  return (
    Number.isSafeInteger(size) &&
    size > 0 &&
    size <= 25 * 1024 * 1024 &&
    /^(application\/(pdf|zip|octet-stream|msword|vnd\.(ms-excel|openxmlformats-officedocument\.(wordprocessingml.document|spreadsheetml.sheet|presentationml.presentation)))|image\/(jpeg|png|webp|heic)|text\/(plain|csv))$/.test(
      type,
    )
  );
}

export async function verifyUpload(path: string, type: string, size: number) {
  const { folderPrefix, bucketName } = getBucketConfig();
  if (
    !live ||
    !validDocumentKey(path) ||
    !path.startsWith(folderPrefix + 'uploads/') ||
    !validUpload(type, size)
  )
    return false;
  const head = await createS3Client().send(new HeadObjectCommand({ Bucket: bucketName, Key: path }));
  return head.ContentLength === size && head.ContentType === type;
}
