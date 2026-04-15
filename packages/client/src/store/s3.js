import axios from 'axios';

const ROOT_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090/api';
const API_KEY = '?key=javier_rodillas';

// This function makes a request to our backend API to get a signed S3 URL
async function getSignedRequest(file) {
  const fileName = encodeURIComponent(file.name);
  // hit our backend API to get a signed s3 url
  const response = await axios.get(`${ROOT_URL}/sign-s3${API_KEY}&file-name=${fileName}&file-type=${file.type}`);
  return response;
}

// upload file directly to S3
async function uploadFileToS3(signedRequest, file, url) {
  await axios.put(signedRequest, file, { headers: { 'Content-Type': file.type } });
  return url;
}

export default async function uploadImage(file) {
  // returns a promise so you can handle error and completion in your component
  const response = await getSignedRequest(file);
  return uploadFileToS3(response.data.signedRequest, file, response.data.url);
}
