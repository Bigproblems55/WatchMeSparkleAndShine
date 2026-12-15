
import path from 'path';
const emailsDirRelativePath = path.normalize('email');
const userProjectLocation = '/var/local/www/www/webdesign/udemy/Nextjs_Ecom2025-Shopping_Platform-fromscratch/Nextjs_Ecom2025-shopping_platform-fromscratch/prostore';
const previewServerLocation = '/var/local/www/www/webdesign/udemy/Nextjs_Ecom2025-Shopping_Platform-fromscratch/Nextjs_Ecom2025-shopping_platform-fromscratch/prostore/.react-email';
const rootDir = '/var/local/www/www/webdesign/udemy/Nextjs_Ecom2025-Shopping_Platform-fromscratch/Nextjs_Ecom2025-shopping_platform-fromscratch/prostore';
/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_IS_BUILDING: 'true',
    REACT_EMAIL_INTERNAL_EMAILS_DIR_RELATIVE_PATH: emailsDirRelativePath,
    REACT_EMAIL_INTERNAL_EMAILS_DIR_ABSOLUTE_PATH: path.resolve(userProjectLocation, emailsDirRelativePath),
    REACT_EMAIL_INTERNAL_PREVIEW_SERVER_LOCATION: previewServerLocation,
    REACT_EMAIL_INTERNAL_USER_PROJECT_LOCATION: userProjectLocation,
    
  },
  turbopack: {
    root: rootDir,
  },
  outputFileTracingRoot: rootDir,
  serverExternalPackages: ['esbuild', 'jiti'],
  typescript: {
    ignoreBuildErrors: true
  },
  staticPageGenerationTimeout: 600,
}

export default nextConfig