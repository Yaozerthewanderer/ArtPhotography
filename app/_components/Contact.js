"use client";

import { toast } from "react-toastify";
import { useFormState } from "react-dom";
import { submitForm } from "../_lib/action";

export default function Contact() {
  const apiKey = process.env.EMAIL_KEY;

  const [result, formAction] = useFormState(submitForm, null);

  // const FormAction = async (formData) => {
  //   const response = await fetch("https://api.web3forms.com/submit", {
  //     method: "POST",
  //     body: formData,
  //   });

  //   const data = await response.json();
  //   console.log(data);
  // };

  return (
    <form action={formAction}>
      <div className="flex justify-center min-v-100 flex-col gap-[2rem]">
        <h2 className="text-4xl">Contact</h2>
        <div className="w-[600px] p-[25px 25px 30px]">
          <label>Full Name</label>
          <input type="hidden" name="access_key" value={apiKey} />
          <input
            className="w-full h-[60px] bg-hue16-100"
            type="text"
            placeholder="enter your name"
            required
            name="name"
          ></input>
        </div>
        <div>
          <label>Email Address</label>
          <input
            type="email"
            className="w-full h-[60px] bg-hue16-100"
            placeholder="enter your email"
            name="email"
            required
          ></input>
        </div>
        <div>
          <label>Your Message</label>
          <textarea
            className="w-full h-[200px] bg-hue16-100"
            name="message"
            placeholder="Enter your message"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full h-[55px] border-0 rounded-sm bg-white cursor-pointer duration-300 hover:bg-amber-200"
        >
          Send Message
        </button>
      </div>
      <span>{result?.message}</span>
    </form>
  );
}
