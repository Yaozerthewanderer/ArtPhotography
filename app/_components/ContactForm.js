"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const apiKey = process.env.NEXT_PUBLIC_EMAIL_KEY;

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!apiKey) {
      toast.error("Missing Web3Forms API key.");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData(event.target);
      formData.append("access_key", apiKey);

      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      });

      const res = await response.json();

      if (res.success) {
        toast.success("Email sent successfully!");
        event.target.reset();
      } else {
        toast.error(res.message || "Failed to send message.");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex justify-center min-h-screen">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-2xl p-[25px] pb-[30px] rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.1)] text-[#333] m-[25px]"
      >
        <h2 className="text-[27px] text-black/75">Contact:</h2>
        <p>If you have a project in mind, please complete the form below.</p>

        <div className="mt-[30px]">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Please enter your name"
            required
            name="name"
            disabled={isSubmitting}
            className="w-full h-[50px] bg-transparent border border-[#ccc] outline-none rounded-[6px] p-[15px] text-[16px] text-[#333] mt-2 disabled:opacity-50"
          />
        </div>

        <div className="mt-[30px]">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Please enter your email"
            name="email"
            required
            disabled={isSubmitting}
            className="w-full h-[50px] bg-transparent border border-[#ccc] outline-none rounded-[6px] p-[15px] text-[16px] text-[#333] mt-2 disabled:opacity-50"
          />
        </div>

        <div className="mt-[30px]">
          <label htmlFor="message">Your Message</label>
          <textarea
            id="message"
            name="message"
            required
            placeholder="Enter your message"
            disabled={isSubmitting}
            className="w-full h-[200px] resize-none bg-transparent border border-[#ccc] outline-none rounded-[6px] p-[15px] text-[16px] text-[#333] mt-2 disabled:opacity-50"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-[55px] border-none rounded-[6px] shadow-[0_0_10px_rgba(0,0,0,0.1)] cursor-pointer text-[16px] mt-[25px] transition duration-500 text-[#463b90] bg-[#d7ddf4] hover:bg-[#463b90] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </main>
  );
}
