const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const UPLOAD_TIMEOUT_MS = 120000;

export function uploadDocumentToCloudinary(file, onProgress) {
    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
        return Promise.reject(
            new Error("Cloudinary upload is not configured for this build.")
        );
    }

    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();
        const payload = new FormData();
        payload.append("file", file, file.name);
        payload.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

        request.open(
            "POST",
            `https://api.cloudinary.com/v1_1/${encodeURIComponent(CLOUDINARY_CLOUD_NAME)}/raw/upload`
        );
        request.timeout = UPLOAD_TIMEOUT_MS;
        request.upload.addEventListener("progress", (event) => {
            if (event.lengthComputable) {
                onProgress?.(Math.round((event.loaded / event.total) * 100));
            }
        });
        request.addEventListener("load", () => {
            let result;
            try {
                result = JSON.parse(request.responseText);
            } catch {
                reject(new Error("Cloudinary returned an unreadable upload response."));
                return;
            }

            if (request.status < 200 || request.status >= 300) {
                reject(new Error(result.error?.message || "Cloudinary could not upload the document."));
                return;
            }

            if (!result.secure_url) {
                reject(new Error("Cloudinary uploaded the document but did not return a secure link."));
                return;
            }

            resolve({
                url: result.secure_url,
                publicId: result.public_id,
            });
        });
        request.addEventListener("error", () => {
            reject(new Error("Network error while uploading to Cloudinary. Check your connection and try again."));
        });
        request.addEventListener("timeout", () => {
            reject(new Error("Cloudinary upload timed out. Please try again."));
        });
        request.addEventListener("abort", () => {
            reject(new Error("Cloudinary upload was interrupted. Please try again."));
        });

        request.send(payload);
    });
}
