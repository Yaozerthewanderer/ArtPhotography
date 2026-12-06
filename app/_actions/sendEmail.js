"use server";

export async function sendEmail(formData) {
  const apiKey = process.env.NEXT_PUBLIC_EMAIL_KEY;

  if (!apiKey) {
    return { success: false, message: "Server configuration error." };
  }

  formData.append("access_key", apiKey);

  const object = Object.fromEntries(formData);
  const json = JSON.stringify(object);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    });

    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      console.error("Non-JSON response from Web3Forms:", response.status, text);
      return {
        success: false,
        message: "Invalid response from email service.",
      };
    }

    const result = await response.json();

    if (result.success) {
      return { success: true };
    } else {
      return {
        success: false,
        message: result.message || "Failed to send message.",
      };
    }
  } catch (error) {
    console.error("sendEmail server error:", error);
    return { success: false, message: "Network error. Please try again." };
  }
}
