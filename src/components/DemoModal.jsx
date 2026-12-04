import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import ContactForm from "./ContactForm";

export default function DemoModal({ open, onClose, productName }) {
    const [successMessage, setSuccessMessage] = useState("");
    const closeModal = useCallback(() => {
        setSuccessMessage("");
        onClose();
    }, [onClose]);
    const demoDescriptions = {
        "The InnVista": "Ready to manage your hotel smarter? Book a live demo.",
        "PlogInn": "Ready to streamline your hotel distribution? Let's talk PlogInn",
        "StafPay": "Ready to transform your HR operation? Let's talk Stafpay",
    };
    const demoDescription = demoDescriptions[productName] || "";

    useEffect(() => {
        if (!open) return undefined;

        const onKey = (event) => {
            if (event.key === "Escape") closeModal();
        };

        document.addEventListener("keydown", onKey);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, closeModal]);

    useEffect(() => {
        if (!open || !successMessage) return undefined;

        const timeout = window.setTimeout(closeModal, 1600);
        return () => window.clearTimeout(timeout);
    }, [open, successMessage, closeModal]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-black/60 px-3 py-3"
            onClick={closeModal}
            role="presentation"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="demo-modal-title"
                className="relative w-full max-w-md rounded-2xl bg-white p-4 shadow-2xl sm:p-5"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close demo form"
                    className="absolute top-4 right-4 rounded-full p-1 text-[#291a06] transition hover:bg-amber-50"
                >
                    <X className="h-5 w-5" aria-hidden="true" />
                </button>

                {successMessage ? (
                    <p role="status" className="py-6 text-center text-base text-[#291a06]">
                        {successMessage}
                    </p>
                ) : (
                    <>
                        <h2
                            id="demo-modal-title"
                            className="pr-8 font-['Fraunces'] text-xl font-medium text-[#291a06] sm:text-2xl"
                        >
                            Book a demo
                        </h2>
                        <p className="mt-1 mb-3 text-xs text-[#8d561e] sm:text-sm">
                            {demoDescription}
                        </p>
                        <ContactForm
                            initialReason="product"
                            subjectOverride={`Demo request: ${productName}`}
                            productName={productName}
                            compact
                            suppressSuccessToast
                            onSuccess={setSuccessMessage}
                        />
                    </>
                )}
            </div>
        </div>
    );
}
