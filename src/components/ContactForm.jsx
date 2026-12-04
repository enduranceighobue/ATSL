import { useEffect, useId, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { email } from "../data/company";
import { CAREER_ROLES } from "../data/career";
import { postFormData } from "../utils/formSubmission";

const CONTACT_REASONS = [
    { value: "general", label: "General enquiry" },
    { value: "product", label: "Product or service enquiry" },
    { value: "partnership", label: "Partnership" },
    { value: "support", label: "Support" },
    { value: "work", label: "Work with us" },
];

const MESSAGE_MAX_LENGTH = 60;
const MAX_CV_BYTES = 5 * 1024 * 1024;
const CV_EXTENSIONS = [".pdf", ".doc", ".docx"];
const CV_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const emptyForm = {
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    reason: "",
    role: "",
    message: "",
};

const inputBaseClass =
    "w-full rounded-xl border bg-white text-[#291a06] outline-none transition placeholder:text-[#9b8877] focus:ring-4 focus:ring-[#cd9432]/15";

function reasonLabel(value) {
    return CONTACT_REASONS.find((item) => item.value === value)?.label ?? "";
}

function isAllowedCV(file) {
    const name = file.name.toLowerCase();
    return CV_EXTENSIONS.some((extension) => name.endsWith(extension));
}

async function readSubmitResult(response) {
    const data = await response.json().catch(() => ({}));
    const succeeded = data.success === true || data.success === "true";

    if (!response.ok || !succeeded) {
        throw new Error(data.message || "Failed to send. Please try again later.");
    }
}

export default function ContactForm({
    initialReason = "",
    subjectOverride = "",
    productName = "",
    compact = false,
    suppressSuccessToast = false,
    onSuccess,
}) {
    const formId = useId();
    const fileInputRef = useRef(null);
    const inputClass = `${inputBaseClass} ${compact ? "px-2 py-1.5 text-xs" : "px-3 py-2.5 text-sm"}`;
    const [formData, setFormData] = useState({
        ...emptyForm,
        reason: initialReason,
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [toast, setToast] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(null);
    const [cvFile, setCvFile] = useState(null);
    const isWorkWithUs = formData.reason === "work";

    useEffect(() => {
        if (!toast) return undefined;

        const timeout = window.setTimeout(() => setToast(null), 6000);
        return () => window.clearTimeout(timeout);
    }, [toast]);

    const validate = (data, file) => {
        const errs = {};

        if (!data.firstName.trim()) {
            errs.firstName = "Enter your first name.";
        }

        if (!data.lastName.trim()) {
            errs.lastName = "Enter your last name.";
        }

        if (!data.email.trim()) {
            errs.email = "Please enter your email address.";
        } else if (!/^[\w-.]+@[\w-]+\.[\w-.]+$/.test(data.email)) {
            errs.email = "Please enter a valid email address.";
        }

        if (!data.reason) {
            errs.reason = "Please select a reason for contacting us.";
        }

        if (data.reason === "work") {
            if (!data.role) {
                errs.role = "Choose a role.";
            }
            if (!file) {
                errs.cv = "Upload your CV.";
            } else if (!isAllowedCV(file)) {
                errs.cv = "Upload a PDF or Word document.";
            } else if (file.size > MAX_CV_BYTES) {
                errs.cv = "Your CV must be 5 MB or smaller.";
            }
        } else if (!data.message.trim()) {
            errs.message = "Please enter a message.";
        }

        return errs;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setToast(null);
        setUploadProgress(isWorkWithUs ? 0 : null);
        setIsSubmitting(true);

        const validation = validate(formData, cvFile);

        setErrors(validation);

        if (Object.keys(validation).length > 0) {
            setTouched({
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                reason: true,
                role: true,
                cv: true,
                message: true,
            });

            setUploadProgress(null);
            setIsSubmitting(false);
            return;
        }

        const selectedReason = reasonLabel(formData.reason);
        const subject = subjectOverride || selectedReason;

        try {
            const formPayload = new FormData();

            formPayload.append(
                "name",
                `${formData.firstName.trim()} ${formData.lastName.trim()}`
            );
            formPayload.append("phone", formData.phone);
            formPayload.append("email", formData.email);
            formPayload.append("reason", selectedReason);

            if (isWorkWithUs) {
                formPayload.append("role", formData.role);
                formPayload.append("attachment", cvFile, cvFile.name);
                formPayload.append("_subject", `Job application: ${formData.role}`);
            } else {
                formPayload.append("message", formData.message);
                if (productName) {
                    formPayload.append("product", productName);
                }
                formPayload.append("subject", subject);
                formPayload.append("_subject", subject);
            }

            formPayload.append("_replyto", formData.email);
            formPayload.append("_template", "table");
            formPayload.append("_captcha", "false");
            formPayload.append("_honey", "");

            const response = await postFormData(
                `https://formsubmit.co/ajax/${email}`,
                formPayload,
                isWorkWithUs ? setUploadProgress : undefined
            );

            await readSubmitResult(response);

            if (!suppressSuccessToast) {
                setToast({
                    type: "success",
                    message: "Your message has been sent successfully.",
                });
            }

            setFormData({ ...emptyForm, reason: initialReason });
            setCvFile(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
            setErrors({});
            setTouched({});
            onSuccess?.("Your message has been sent successfully.");
        } catch (err) {
            console.error(err);
            setToast({
                type: "error",
                message: err instanceof Error && err.message
                    ? err.message
                    : "Something went wrong. Please try again later.",
            });
        } finally {
            setUploadProgress(null);
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => {
            const next = { ...prev };
            delete next[name];
            if (name === "reason") {
                delete next.message;
                delete next.role;
                delete next.cv;
            }
            return next;
        });
    };

    const handleCVChange = (event) => {
        const file = event.target.files?.[0] ?? null;
        setCvFile(file);
        setTouched((prev) => ({ ...prev, cv: true }));
        setErrors((prev) => {
            const next = { ...prev };
            delete next.cv;
            if (file && !isAllowedCV(file)) {
                next.cv = "Upload a PDF or Word document.";
            } else if (file && file.size > MAX_CV_BYTES) {
                next.cv = "Your CV must be 5 MB or smaller.";
            }
            return next;
        });
    };

    const handleBlur = (e) => {
        const { name } = e.target;

        setTouched((prev) => ({
            ...prev,
            [name]: true,
        }));
    };

    const showError = (field) => {
        return Boolean(touched[field] && errors[field]);
    };

    return (
        <>
            {toast && (
                <div
                    role="status"
                    aria-live="polite"
                    className={`fixed top-5 right-5 z-[90] w-[min(92vw,24rem)] rounded-lg px-4 py-3 text-sm text-white shadow-lg ${
                        toast.type === "success" ? "bg-green-600" : "bg-red-600"
                    }`}
                >
                    <div className="flex items-start justify-between gap-3">
                        <p>{toast.message}</p>
                        <button
                            type="button"
                            onClick={() => setToast(null)}
                            aria-label="Dismiss message"
                            className="shrink-0 text-lg leading-none text-white/80 hover:text-white"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            <div className={compact ? "mb-2" : "mb-4"}>
                <h3 className={`font-['Fraunces'] font-normal italic leading-snug text-[#291a06] ${compact ? "text-lg" : "text-xl"}`}>
                    {isWorkWithUs ? "Work with us" : "Send us a message"}
                </h3>
            </div>

            <form
                onSubmit={handleSubmit}
                encType="multipart/form-data"
                className={compact ? "space-y-2" : "space-y-3"}
            >
                <div className={compact ? "grid grid-cols-2 gap-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
                    <div className={compact ? "space-y-0.5" : "space-y-1"}>
                        <label htmlFor={`${formId}-first-name`} className="text-xs font-medium text-[#5c4030]">
                            First name
                        </label>
                        <input
                            type="text"
                            id={`${formId}-first-name`}
                            name="firstName"
                            placeholder="First name"
                            value={formData.firstName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            autoComplete="given-name"
                            aria-invalid={showError("firstName")}
                            aria-describedby={showError("firstName") ? `${formId}-first-name-error` : undefined}
                            className={`${inputClass} ${showError("firstName") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"}`}
                        />
                        {showError("firstName") && (
                            <p id={`${formId}-first-name-error`} className="text-xs text-red-600">{errors.firstName}</p>
                        )}
                    </div>

                    <div className={compact ? "space-y-0.5" : "space-y-1"}>
                        <label htmlFor={`${formId}-last-name`} className="text-xs font-medium text-[#5c4030]">
                            Last name
                        </label>
                        <input
                            type="text"
                            id={`${formId}-last-name`}
                            name="lastName"
                            placeholder="Last name"
                            value={formData.lastName}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            autoComplete="family-name"
                            aria-invalid={showError("lastName")}
                            aria-describedby={showError("lastName") ? `${formId}-last-name-error` : undefined}
                            className={`${inputClass} ${showError("lastName") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"}`}
                        />
                        {showError("lastName") && (
                            <p id={`${formId}-last-name-error`} className="text-xs text-red-600">{errors.lastName}</p>
                        )}
                    </div>
                </div>

                <div className={compact ? "grid grid-cols-2 gap-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2"}>
                    <div className={compact ? "space-y-0.5" : "space-y-1"}>
                        <label htmlFor={`${formId}-email`} className="text-xs font-medium text-[#5c4030]">
                            Email
                        </label>
                        <input
                            type="email"
                            id={`${formId}-email`}
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            autoComplete="email"
                            aria-invalid={showError("email")}
                            aria-describedby={showError("email") ? `${formId}-email-error` : undefined}
                            className={`${inputClass} ${showError("email") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"}`}
                        />
                        {showError("email") && (
                            <p id={`${formId}-email-error`} className="text-xs text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div className={compact ? "space-y-0.5" : "space-y-1"}>
                        <label htmlFor={`${formId}-phone`} className="text-xs font-medium text-[#5c4030]">
                            Phone <span className="text-[#9b8877]">(optional)</span>
                        </label>
                        <input
                            type="tel"
                            id={`${formId}-phone`}
                            name="phone"
                            placeholder="Phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            autoComplete="tel"
                            aria-invalid={showError("phone")}
                            className={`${inputClass} ${showError("phone") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"}`}
                        />
                    </div>
                </div>

                <div className={compact ? "space-y-0.5" : "space-y-1"}>
                    <label htmlFor={`${formId}-reason`} className="text-xs font-medium text-[#5c4030]">
                        How can we help?
                    </label>
                    <select
                        id={`${formId}-reason`}
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={showError("reason")}
                        aria-describedby={showError("reason") ? `${formId}-reason-error` : undefined}
                        className={`${inputClass} ${showError("reason") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"} ${formData.reason ? "" : "text-[#9b8877]"}`}
                    >
                        <option value="">Select a reason</option>
                        {CONTACT_REASONS.map((item) => (
                            <option key={item.value} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                    {showError("reason") && (
                        <p id={`${formId}-reason-error`} className="text-xs text-red-600">{errors.reason}</p>
                    )}
                </div>

                {isWorkWithUs ? (
                    <>
                        <div className={compact ? "space-y-0.5" : "space-y-1"}>
                            <span className="block text-xs font-medium text-[#5c4030]"></span>
                            <input
                                id={`${formId}-cv`}
                                ref={fileInputRef}
                                type="file"
                                name="cv"
                                accept={CV_ACCEPT}
                                onChange={handleCVChange}
                                aria-label="Upload your CV"
                                aria-invalid={showError("cv")}
                                aria-describedby={`${formId}-cv-help${showError("cv") ? ` ${formId}-cv-error` : ""}`}
                                className="sr-only"
                            />
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cd9432] bg-[#fff8eb] px-4 py-2 text-sm font-medium text-[#291a06] transition hover:bg-amber-100 focus:outline-none focus:ring-4 focus:ring-[#cd9432]/25"
                            >
                                <Upload className="h-4 w-4" aria-hidden="true" />
                                Upload CV
                            </button>
                            <p id={`${formId}-cv-help`} className="text-xs leading-relaxed text-[#8a715d]">
                                PDF or Word document, max 5 MB.
                            </p>
                            {cvFile && (
                                <p className="break-all text-xs text-[#5c4030]">{cvFile.name}</p>
                            )}
                            {showError("cv") && (
                                <p id={`${formId}-cv-error`} className="text-xs text-red-600">{errors.cv}</p>
                            )}
                        </div>

                        <div className={compact ? "space-y-0.5" : "space-y-1"}>
                            <label htmlFor={`${formId}-role`} className="text-xs font-medium text-[#5c4030]">
                                Role you are applying for
                            </label>
                            <select
                                id={`${formId}-role`}
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                aria-invalid={showError("role")}
                                aria-describedby={showError("role") ? `${formId}-role-error` : undefined}
                                className={`${inputClass} ${showError("role") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"} ${formData.role ? "" : "text-[#9b8877]"}`}
                            >
                                <option value="">Select a role</option>
                                {CAREER_ROLES.map((role) => (
                                    <option key={role} value={role}>{role}</option>
                                ))}
                            </select>
                            {showError("role") && (
                                <p id={`${formId}-role-error`} className="text-xs text-red-600">{errors.role}</p>
                            )}
                        </div>
                    </>
                ) : (
                    <div className={compact ? "space-y-0.5" : "space-y-1"}>
                        <label htmlFor={`${formId}-message`} className="text-xs font-medium text-[#5c4030]">
                            Message
                        </label>
                        <textarea
                            id={`${formId}-message`}
                            name="message"
                            placeholder="Tell us what you need"
                            value={formData.message}
                            maxLength={MESSAGE_MAX_LENGTH}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={showError("message")}
                            aria-describedby={`${formId}-message-count${showError("message") ? ` ${formId}-message-error` : ""}`}
                            className={`${inputClass} ${compact ? "h-14" : "h-20"} resize-none ${showError("message") ? "border-red-500 focus:border-red-500" : "border-[#ead9bf] focus:border-[#cd9432]"}`}
                        />
                        <p id={`${formId}-message-count`} className="text-right text-xs text-[#8a715d]">
                            {MESSAGE_MAX_LENGTH - formData.message.length} characters remaining
                        </p>
                        {showError("message") && (
                            <p id={`${formId}-message-error`} className="text-xs text-red-600">{errors.message}</p>
                        )}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`inline-flex cursor-pointer items-center justify-center rounded-full bg-[#291a06] font-medium text-white transition hover:bg-[#3b260b] focus:outline-none focus:ring-4 focus:ring-[#cd9432]/25 disabled:cursor-wait disabled:opacity-70 ${compact ? "px-5 py-2 text-xs" : "px-6 py-2.5 text-sm"}`}
                >
                    {isSubmitting
                        ? uploadProgress !== null
                            ? `Uploading CV ${uploadProgress}%`
                            : "Sending..."
                        : "Send message"}
                </button>
            </form>
        </>
    );
}
