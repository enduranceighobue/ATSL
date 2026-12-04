const SUBMISSION_TIMEOUT_MS = 120000;

export function postFormData(url, formData, onUploadProgress) {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();
        request.open("POST", url);
        request.timeout = SUBMISSION_TIMEOUT_MS;
        request.setRequestHeader("Accept", "application/json");

        request.upload.addEventListener("progress", (event) => {
            if (event.lengthComputable) {
                onUploadProgress?.(Math.round((event.loaded / event.total) * 100));
            }
        });
        request.upload.addEventListener("load", () => onUploadProgress?.(null));
        request.addEventListener("load", () => {
            resolve({
                ok: request.status >= 200 && request.status < 300,
                json: async () => JSON.parse(request.responseText),
            });
        });
        request.addEventListener("error", () => {
            reject(new Error("Network error. Check your connection and try again."));
        });
        request.addEventListener("timeout", () => {
            reject(new Error("Submission timed out. Please try again."));
        });
        request.addEventListener("abort", () => {
            reject(new Error("Submission was interrupted. Please try again."));
        });

        request.send(formData);
    });
}
