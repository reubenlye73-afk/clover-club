// Replace these with your Supabase project's URL and publishable key.
// Do not put a service-role or secret key in browser code.
const SUPABASE_URL = "https://yhiqknfwurzahfkrxbbe.supabase.co/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP";

const form = document.getElementById("sign-in-form");
const statusMessage = document.getElementById("status");
const submitButton = document.getElementById("sign-in-button");

const isConfigured =
  SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL" &&
  SUPABASE_PUBLISHABLE_KEY !== "YOUR_SUPABASE_PUBLISHABLE_KEY";

if (!isConfigured) {
  statusMessage.textContent = "Add your Supabase project URL and publishable key to worker.js.";
  submitButton.disabled = true;
} else if (!window.supabase) {
  statusMessage.textContent = "Supabase could not load. Check your internet connection and reload.";
  submitButton.disabled = true;
} else {
  const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusMessage.textContent = "";
    submitButton.disabled = true;
    submitButton.textContent = "Signing in…";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const { error } = await client.auth.signInWithPassword({ email, password });

    if (error) {
      statusMessage.textContent = "Sign-in failed. Check your email and password.";
      submitButton.disabled = false;
      submitButton.textContent = "Sign in";
      return;
    }

    // This redirects after sign-in, but a static /game folder is not truly private.
    window.location.href = new URL("./game/index.html", window.location.href).href;
  });
}
