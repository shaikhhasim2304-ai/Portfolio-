"use server";

export async function submitContact(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");
  
  if (!name || !email || !message) {
    return { error: "Please fill in all fields." };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "7801db21-db21-439b-8cd6-3d43ac147f71",
        name: name,
        email: email,
        message: message,
      }),
    });
    
    const result = await response.json();
    if (result.success) {
      return { success: true, message: `Thanks ${name}! Your message has been sent.` };
    } else {
      return { error: result.message || "Failed to send message." };
    }
  } catch (error) {
    return { error: "Network error. Please try again later." };
  }
}
