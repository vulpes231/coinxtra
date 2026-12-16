import React, { useState } from "react";
import { Sidebar } from "../components";
import {
  FaChevronDown,
  FaCircleQuestion,
  FaHeadset,
  FaMagnifyingGlass,
} from "react-icons/fa6";

const faqData = [
  {
    category: "Account",
    questions: [
      {
        question: "How do I create an account?",
        answer:
          "You can create an account by visiting the registration page and completing the required information. Once registered, you can log in to access your dashboard.",
      },
      {
        question: "How can I update my profile information?",
        answer:
          "Navigate to your Profile page from the sidebar. Select the edit option to update your personal information.",
      },
      {
        question: "How do I change my password?",
        answer:
          "Go to your Profile page and use the Change Password section. Enter your current password, choose a new password, and confirm it.",
      },
    ],
  },
  {
    category: "Deposits",
    questions: [
      {
        question: "How do I fund my account?",
        answer:
          "Navigate to the Deposit page from your dashboard. Follow the displayed instructions to make a deposit using the supported payment method.",
      },
      {
        question: "How long does a deposit take?",
        answer:
          "Deposit processing times depend on the payment method and network confirmation requirements. You can monitor your transaction status in your deposit history.",
      },
      {
        question: "Where can I find my deposit history?",
        answer:
          "Your deposit history is available on the Deposit page, where you can review previous transactions and their statuses.",
      },
    ],
  },
  {
    category: "Withdrawals",
    questions: [
      {
        question: "How do I withdraw funds?",
        answer:
          "Visit the Withdraw page, enter your receiving wallet address, specify the amount, and complete the required verification.",
      },
      {
        question: "How long do withdrawals take?",
        answer:
          "Withdrawal processing depends on internal verification and the blockchain network. You can monitor progress from your withdrawal history.",
      },
      {
        question: "Can I cancel a withdrawal?",
        answer:
          "Contact support immediately if you need assistance with a pending withdrawal. Transactions already broadcast to the blockchain generally cannot be reversed.",
      },
    ],
  },
  {
    category: "Security",
    questions: [
      {
        question: "How do I keep my account secure?",
        answer:
          "Use a strong, unique password, never share your login credentials, and keep your account information private.",
      },
      {
        question: "What should I do if I cannot access my account?",
        answer:
          "Use the available account recovery option or contact the support team for assistance with restoring access.",
      },
    ],
  },
];

const Faq = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [search, setSearch] = useState("");

  const filteredFaqs = faqData
    .map((group) => ({
      ...group,
      questions: group.questions.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) ||
          item.answer.toLowerCase().includes(search.toLowerCase()),
      ),
    }))
    .filter((group) => group.questions.length > 0);

  const toggleQuestion = (id) => {
    setActiveQuestion((prev) => (prev === id ? null : id));
  };

  return (
    <section className="min-h-screen w-full overflow-x-hidden bg-slate-50 pt-[70px]">
      <Sidebar />

      <main className="w-full min-w-0 p-4 md:p-6 lg:ml-[250px] lg:w-[calc(100%-250px)] xl:ml-[270px] xl:w-[calc(100%-270px)]">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Header */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-yellow-600">
              Help center
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-800 md:text-3xl">
              Frequently Asked Questions
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Find answers to common questions about your account and
              transactions.
            </p>
          </div>

          {/* Search */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 md:p-8">
            <div className="relative z-10 max-w-xl">
              <h2 className="text-xl font-semibold text-white">
                How can we help you?
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Search our help center for answers.
              </p>

              <div className="relative mt-5">
                <FaMagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActiveQuestion(null);
                  }}
                  placeholder="Search questions..."
                  className="w-full rounded-xl border border-white/10 bg-white px-11 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-yellow-500"
                />
              </div>
            </div>

            <FaCircleQuestion className="absolute -bottom-8 -right-4 h-40 w-40 text-white/[0.04]" />
          </div>

          {/* FAQ Sections */}
          <div className="space-y-6">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((group) => (
                <div
                  key={group.category}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                >
                  <div className="border-b border-slate-100 px-5 py-4">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {group.category}
                    </h3>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {group.questions.map((item) => {
                      const id = `${group.category}-${item.question}`;
                      const isOpen = activeQuestion === id;

                      return (
                        <div key={id}>
                          <button
                            type="button"
                            onClick={() => toggleQuestion(id)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                          >
                            <span className="text-sm font-medium text-slate-700">
                              {item.question}
                            </span>

                            <FaChevronDown
                              className={`shrink-0 text-xs text-yellow-600 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isOpen && (
                            <div className="bg-slate-50 px-5 pb-5 pt-1">
                              <p className="text-sm leading-7 text-slate-500">
                                {item.answer}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-slate-100 bg-white px-5 py-12 text-center">
                <FaCircleQuestion className="mx-auto text-3xl text-slate-300" />

                <h3 className="mt-4 font-semibold text-slate-700">
                  No questions found
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Try searching with a different keyword.
                </p>
              </div>
            )}
          </div>

          {/* Support */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-yellow-100 bg-yellow-50 p-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                <FaHeadset className="text-lg" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Still need help?
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Contact our support team for assistance.
                </p>
              </div>
            </div>

            <a
              href="mailto:support@yourdomain.com"
              className="rounded-xl bg-yellow-500 px-5 py-3 text-xs font-semibold text-white transition hover:bg-yellow-600"
            >
              Contact support
            </a>
          </div>
        </div>
      </main>
    </section>
  );
};

export default Faq;
