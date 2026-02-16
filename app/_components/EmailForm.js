import styled from "styled-components";
import toast from "react-hot-toast";

const StyledMain = styled.main`
  display: flex;
  justify-content: center;
  /* align-items: center; */
  min-height: 100vh;
`;

const StyledForm = styled.form`
  width: 600px;
  width: 100%;
  padding: 25px 25px 30px;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  color: #333;
  margin: 25px;

  h2 {
    font-size: 30px;
    text-align: center;
  }

  div {
    margin-top: 30px;
  }

  input {
    width: 100%;
    height: 50px;
    background: transparent;
    border: solid 1px #ccc;
    outline: none;
    border-radius: 6px;
    padding: 15px;
    font-size: 16px;
    color: #333;
    margin-top: 8px;
  }

  textArea {
    width: 100%;
    height: 200px;
    resize: none;
  }

  button {
    width: 100%;
    height: 55px;
    border: none;
    border-radius: 6px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    font-size: 16px;
    margin-top: 25px;
    transition: 0.5s;
  }

  button:hover {
    background: #ccc;
  }
`;

export default function EmailForm() {
  const apiKey = import.meta.env.VITE_EMAIL_KEY;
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
    <StyledMain>
      <StyledForm onSubmit={onSubmit}>
        <h2>Contact</h2>
        <div>
          <label>Full Name</label>
          <input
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
            placeholder="enter your email"
            name="email"
            required
          ></input>
        </div>
        <div>
          <label>Your Message</label>
          <textarea name="message" placeholder="Enter your message"></textarea>
        </div>
        <button type="submit">Send Message</button>
      </StyledForm>
    </StyledMain>
  );
}
