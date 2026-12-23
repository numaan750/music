"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  FiChevronDown,
  FiEdit,
  FiList,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiSend,
  FiUser,
} from "react-icons/fi";
import { FaCheckCircle, FaEnvelope } from "react-icons/fa";
import { BsChatLeftText } from "react-icons/bs";

const contactInfo = [
  { icon: FiMail, text: "Suport@songlume.com", href: "mailto:Suport@songlume.com" },
  { icon: FiMapPin, text: "Faisalabad, Pakistan" },
  { icon: FiPhone, text: "+92 (300) 1234 968", href: "tel:+923001234968" },
];

const inputWrapper =
  "flex items-center gap-3 rounded-2xl border border-[#7B7B7B] bg-transparent px-4 sm:px-4";

const inputField =
  "w-full bg-transparent py-4 text-base text-white placeholder:text-neutral-500 outline-none";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

async function fetchCaptcha() {
  const response = await fetch("/api/contact/captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok || !result.image || !result.token) {
    throw new Error("Could not load CAPTCHA");
  }

  return result;
}

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [captcha, setCaptcha] = useState({ image: "", token: "", answer: "" });
  const [isCaptchaLoading, setIsCaptchaLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const refreshCaptcha = useCallback(async () => {
    setIsCaptchaLoading(true);
    setCaptcha((current) => ({ ...current, answer: "" }));

    try {
      const result = await fetchCaptcha();
      setCaptcha({ image: result.image, token: result.token, answer: "" });
    } catch {
      setFeedback({
        type: "error",
        message: "The security check could not be loaded. Please try again.",
      });
    } finally {
      setIsCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadCaptcha() {
      try {
        const result = await fetchCaptcha();
        if (active) {
          setCaptcha({ image: result.image, token: result.token, answer: "" });
        }
      } catch {
        if (active) {
          setFeedback({
            type: "error",
            message:
              "The security check could not be loaded. Please try again.",
          });
        }
      } finally {
        if (active) setIsCaptchaLoading(false);
      }
    }

    void loadCaptcha();
    return () => {
      active = false;
    };
  }, []);

  const canSubmit =
    Object.values(formData).every((value) => value.trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
    captcha.answer.trim().length === 6 &&
    Boolean(captcha.image && captcha.token) &&
    !isCaptchaLoading &&
    !isSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          captchaAnswer: captcha.answer,
          captchaToken: captcha.token,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setFeedback({
          type: "error",
          message: result.error || "We couldn't send your message.",
        });

        if (result.code === "INVALID_CAPTCHA") {
          await refreshCaptcha();
          setFeedback({
            type: "error",
            message: result.error || "Please try a new security code.",
          });
        }
        return;
      }

      setFormData(emptyForm);
      setFeedback({
        type: "success",
        message:
          result.message ||
          "We've received your message, and the SongLume team will get back to you soon.",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "We couldn't send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full py-12 md:py-16">
      <div className="mycontainer">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-2">
            <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Contact Us
            </h2>

            <p className="mt-3 text-[16px] leading-normal sm:text-[18px] lg:mt-5 lg:text-[20px] text-white">
              We are committed to processing the information in order to contact
              you and talk about your project.
            </p>

            <div className="mt-8 flex max-w-md flex-col gap-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-center gap-4">
                    <Icon className="shrink-0 text-xl text-[#6B15C6]" />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-base text-white transition-colors hover:text-[#D2A8FF] sm:text-lg"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-base text-white sm:text-lg">
                        {item.text}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Card */}
          <div className="rounded-[32px] bg-[#1E1E1E] p-5 sm:p-8 lg:col-span-3 lg:rounded-[40px]">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF3D81] sm:h-14 sm:w-14 sm:rounded-2xl">
                {feedback?.type === "success" ? (
                  <FaCheckCircle className="text-xl text-white sm:text-2xl" />
                ) : (
                  <BsChatLeftText className="text-xl text-white sm:text-2xl" />
                )}
              </div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                {feedback?.type === "success"
                  ? "Message Sent Successfully"
                  : "Send Us a Message"}
              </h3>
            </div>

            {feedback?.type === "success" ? (
              <div
                role="status"
                className="mt-6 flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-[#7B7B7B] bg-[#292929] px-6 py-10 text-center"
              >
                <FaCheckCircle
                  className="text-5xl text-[#FF3D81]"
                  aria-hidden="true"
                />
                <h4 className="mt-5 text-2xl font-bold text-white">
                  Thanks for reaching out!
                </h4>
                <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-200">
                  {feedback.message}
                </p>
                <p className="mt-4 text-sm text-neutral-400">
                  Sent from the SongLume music creation website.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-col gap-4"
              >
                {/* Names */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className={inputWrapper}>
                    <FiUser
                      className={`shrink-0 text-xl ${
                        formData.firstName.trim()
                          ? "text-white"
                          : "text-neutral-500"
                      }`}
                    />
                    <input
                      type="text"
                      name="firstName"
                      autoComplete="given-name"
                      placeholder="First Name"
                      className={inputField}
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData((current) => ({
                          ...current,
                          firstName: e.target.value,
                        }))
                      }
                      required
                    />
                  </label>

                  <label className={inputWrapper}>
                    <FiUser
                      className={`shrink-0 text-xl ${
                        formData.lastName.trim()
                          ? "text-white"
                          : "text-neutral-500"
                      }`}
                    />
                    <input
                      type="text"
                      name="lastName"
                      autoComplete="family-name"
                      placeholder="Last Name"
                      className={inputField}
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData((current) => ({
                          ...current,
                          lastName: e.target.value,
                        }))
                      }
                      required
                    />
                  </label>
                </div>

                {/* Email */}
                <label className={inputWrapper}>
                  <FiMail
                    className={`shrink-0 text-xl ${
                      formData.email.trim() ? "text-white" : "text-neutral-500"
                    }`}
                  />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    className={inputField}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        email: e.target.value,
                      }))
                    }
                    required
                  />
                </label>

                {/* Subject */}
                <label className={`${inputWrapper} relative`}>
                  <FiList
                    className={`shrink-0 text-xl ${
                      formData.subject ? "text-white" : "text-neutral-500"
                    }`}
                  />
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        subject: e.target.value,
                      }))
                    }
                    className={`w-full cursor-pointer appearance-none bg-transparent py-4 pr-8 text-base outline-none ${
                      formData.subject ? "text-white" : "text-neutral-500"
                    }`}
                    required
                  >
                    <option value="" disabled>
                      Subject
                    </option>
                    <option className="bg-[#1E1E1E] text-white" value="support">
                      Support
                    </option>
                    <option
                      className="bg-[#1E1E1E] text-white"
                      value="feedback"
                    >
                      Feedback
                    </option>
                    <option
                      className="bg-[#1E1E1E] text-white"
                      value="partnership"
                    >
                      Partnership
                    </option>
                    <option className="bg-[#1E1E1E] text-white" value="other">
                      Other
                    </option>
                  </select>
                  <FiChevronDown
                    className={`pointer-events-none absolute right-4 text-xl sm:right-6 ${
                      formData.subject ? "text-white" : "text-neutral-500"
                    }`}
                  />
                </label>

                {/* Message */}
                <label className={`${inputWrapper} items-start py-4`}>
                  <FiEdit
                    className={`mt-0.5 shrink-0 text-xl ${
                      formData.message.trim()
                        ? "text-white"
                        : "text-neutral-500"
                    }`}
                  />
                  <textarea
                    rows={6}
                    name="message"
                    placeholder="Your Message"
                    className="w-full resize-none bg-transparent text-base text-white placeholder:text-neutral-500 outline-none"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((current) => ({
                        ...current,
                        message: e.target.value,
                      }))
                    }
                    maxLength={5000}
                    required
                  />
                </label>

                {/* CAPTCHA */}
                <div
                  role="group"
                  aria-label="Security check"
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl border border-[#7B7B7B] bg-[#292929] p-2 sm:flex"
                >
                  {captcha.image ? (
                    <Image
                      src={captcha.image}
                      alt="CAPTCHA code with six mixed-case letters and numbers"
                      width={320}
                      height={90}
                      unoptimized
                      className="h-auto w-full min-w-[88px] max-w-[190px] rounded-lg border border-[#EAE4F5] bg-white sm:order-1 sm:w-[48%]"
                    />
                  ) : (
                    <span
                      className="flex h-12 w-full min-w-[88px] max-w-[190px] items-center justify-center rounded-lg border border-[#7B7B7B] bg-[#1E1E1E] text-xs text-neutral-300 sm:order-1 sm:w-[48%]"
                      role="status"
                    >
                      {isCaptchaLoading ? "Loading..." : "Unavailable"}
                    </span>
                  )}

                  <input
                    type="text"
                    name="captchaAnswer"
                    aria-label="Enter the CAPTCHA code"
                    className="col-span-2 row-start-2 h-12 min-w-0 rounded-xl border border-[#7B7B7B] bg-[#1E1E1E] px-3 text-sm text-white outline-none placeholder:text-neutral-400 focus:border-[#FF3D81] sm:order-2 sm:flex-1"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={6}
                    placeholder="Code"
                    value={captcha.answer}
                    onChange={(e) =>
                      setCaptcha((current) => ({
                        ...current,
                        answer: e.target.value,
                      }))
                    }
                    required
                  />

                  <button
                    type="button"
                    onClick={() => void refreshCaptcha()}
                    disabled={isCaptchaLoading}
                    aria-label="Refresh CAPTCHA"
                    title="Get a new security code"
                    className="col-start-2 row-start-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7B7B7B] bg-[#1E1E1E] text-[#D3BBFF] transition hover:bg-[#383838] disabled:cursor-not-allowed disabled:opacity-50 sm:order-3"
                  >
                    <FiRefreshCw
                      className={isCaptchaLoading ? "animate-spin" : ""}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {feedback?.type === "error" && (
                  <p role="alert" className="text-sm text-red-700">
                    {feedback.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className={`flex w-[200px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(102deg,#6A00F4_-25%,#FF3D81_40%,#FF6A00_84%,#FFD60A_120%)] py-4 text-base font-semibold text-white transition duration-300 sm:text-lg ${
                    canSubmit
                      ? "cursor-pointer hover:brightness-110"
                      : "cursor-not-allowed opacity-50"
                  }`}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <FiSend className="text-xl" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
