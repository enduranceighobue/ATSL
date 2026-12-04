import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const faqSections = [
  {
    title: "THE INNVISTA | HOTEL MANAGEMENT SYSTEM",
    questions: [
      {
        question: "What is The InnVista, and what types of hotels can use it?",
        answer:
          "The InnVista is a Hotel Management System that helps hotels manage reservations, rooms, billing and daily operations. It is suitable for hotels of different sizes and types.",
      },
      {
        question: "Can The InnVista manage restaurants, bars and other hotel outlets?",
        answer:
          "Yes. Its F&B and POS features help hotels manage orders, sales and payments across connected outlets.",
      },
      {
        question: "How does The InnVista help hotel owners prevent errors and revenue leakage?",
        answer:
          "It centralises transactions, improves billing accuracy and provides reports and activity records that help management monitor sales and identify discrepancies.",
      },
    ],
  },
  {
    title: "STAFPAY | HR & PAYROLL MANAGEMENT",
    questions: [
      {
        question: "Can we manage staff deployed across different client sites and locations?",
        answer:
          "Stafpay is designed to help organisations manage staff information across multiple teams and locations from one system.",
      },
      {
        question: "Can Stafpay automate monthly salaries, PAYE and pension?",
        answer:
          "Stafpay streamlines payroll processing. Confirm the availability and configuration of PAYE and pension calculations with ATSL.",
      },
      {
        question: "Does Stafpay integrate with QuickBooks and support compliance and contracts?",
        answer:
          "Please contact ATSL to confirm QuickBooks integration and the specific compliance and contract-management features available.",
      },
    ],
  },
  {
    title: "PLOGINN | OTA CHANNEL MANAGER",
    questions: [
      {
        question: "What is PlogInn?",
        answer:
          "PlogInn is an OTA channel manager that helps hotels manage room distribution across connected online booking platforms.",
      },
      {
        question: "Does PlogInn synchronise room availability and rates?",
        answer:
          "Yes. It synchronises room availability and rates across connected booking channels.",
      },
      {
        question: "What does a channel manager do?",
        answer:
          "A channel manager updates room availability and rates across connected booking platforms from one central system, helping reduce manual work and overbooking.",
      },
      {
        question: "How do we get started with PlogInn?",
        answer:
          "Contact ATSL for a consultation. Our team will review your needs, confirm supported channels and guide you through setup.",
      },
    ],
  },
];

export default function Faqs() {
  const [openQuestion, setOpenQuestion] = useState(null);

  return (
    <section
      className="bg-white px-4 py-10 sm:px-6 sm:py-14"
      aria-labelledby="faqs-heading"
    >
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-10 text-center sm:mb-12">
          <h1
            id="faqs-heading"
            className="font-['Fraunces'] text-2xl font-normal italic leading-tight tracking-tight text-[#291a06] sm:text-3xl lg:text-4xl"
          >
            Frequently Asked Questions
          </h1>
          <div className="mt-3 flex justify-center">
            <div className="h-0.5 w-16 bg-[#cd9432]" />
          </div>
        </header>

        <div className="space-y-10">
          {faqSections.map((section, sectionIndex) => (
            <section key={section.title} aria-labelledby={`faq-section-${sectionIndex}`}>
              <h2
                id={`faq-section-${sectionIndex}`}
                className="mb-4 font-['Fraunces'] text-lg font-normal leading-snug text-[#cd9432] sm:text-xl"
              >
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.questions.map((faq, questionIndex) => {
                  const questionId = `${sectionIndex}-${questionIndex}`;
                  const isOpen = openQuestion === questionId;
                  const answerId = `faq-answer-${questionId}`;

                  return (
                    <article
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-[#cd9432]/70 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenQuestion(isOpen ? null : questionId)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#cd9432]/10"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                      >
                        <span className="font-['Fraunces'] text-base font-normal italic leading-snug text-[#291a06] sm:text-lg">
                          {questionIndex + 1}. {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#cd9432] transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p
                          id={answerId}
                          className="border-t border-[#cd9432]/40 px-5 py-4 text-sm leading-relaxed text-[#291a06] sm:text-base"
                        >
                          {faq.answer}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-center text-sm italic leading-relaxed text-[#5c4030] sm:text-base">
          For more information or to request a product demonstration,{" "}
          <Link
            to="/contactUs"
            className="font-['Fraunces'] text-[#9a6412] underline decoration-[#cd9432] underline-offset-4 transition-colors hover:text-[#291a06]"
          >
            contact ATSL
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
