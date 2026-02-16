export const metadata = {
  title: "Contact",
};

//Refresh everyday
export const revalidate = 2000000;

export default function Page() {
  const apiKey = process.env.EMAIL_KEY;
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", apiKey);

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      toast.success("Email successful");
    }
  };
  return (
    <div className="flex justify-center min-v-100 flex-col gap-[2rem]">
      <h2 className="text-4xl">Contact</h2>
      <div className="w-[600px] p-[25px 25px 30px]">
        <label>Full Name</label>
        <input
          className="w-full h-[60px] bg-white"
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
          className="w-full h-[60px] bg-white"
          placeholder="enter your email"
          name="email"
          required
        ></input>
      </div>
      <div>
        <label>Your Message</label>
        <textarea
          className="w-full h-[200px] bg-white"
          name="message"
          placeholder="Enter your message"
        ></textarea>
      </div>
      <button
        className="w-full h-[55px] border-0 rounded-sm bg-white cursor-pointer duration-300 hover:bg-amber-200"
        type="submit"
      >
        Send Message
      </button>
    </div>
  );
}
