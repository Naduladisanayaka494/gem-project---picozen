import { setupUploadFileRoute } from '@/routes/storage/routes/upload-file-route';
import { setupDownloadFileRoute } from '@/routes/storage/routes/download-file-route';

export function setupStorageRoutes() {
    setupUploadFileRoute();
    setupDownloadFileRoute();
}
