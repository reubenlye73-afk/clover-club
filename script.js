import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Paste your Supabase Project URL and publishable key between the quotes.
const SUPABASE_URL = "https://yhiqknfwurzahfkrxbbe.supabase.co/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_TAp6zUqEkv12YpQiVTI9Ew_zwS7cpKP";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const loginView = document.querySelector("#login-view");
const gameView = document.querySelector("#game-view");
const form = document.querySelector("#access-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const statusMessage = document.querySelector("#status");
const signInButton = document.querySelector("#sign-in-button");
const signOutButton = document.querySelector("#sign-out-button");
const gameFrame = document.querySelector("#game-frame");

function showSignedInView(isSignedIn) {
  loginView.hidden = isSignedIn;
  gameView.hidden = !isSignedIn;

  if (isSignedIn) {
    // Load the game only after a successful sign-in.
    if (!gameFrame.src) {
      gameFrame.src = "game/index.html";
    }
  } else {
    gameFrame.removeAttribute("src");
  }
}

// Restore the view if this browser already has a Supabase session.
const { data: sessionData, error: sessionError } =
  await supabase.auth.getSession();

if (sessionError) {
  statusMessage.textContent = "Could not check sign-in. Please try again.";
} else {
  showSignedInView(Boolean(sessionData.session));
}

// Keep the page in sync with sign-in and sign-out changes.
supabase.auth.onAuthStateChange((_event, session) => {
  showSignedInView(Boolean(session));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  signInButton.disabled = true;
  signInButton.textContent = "Signing in…";

  const { error } = await supabase.auth.signInWithPassword({
    email: emailInput.value.trim(),
    password: passwordInput.value
  });

  signInButton.disabled = false;
  signInButton.textContent = "Sign in";

  if (error) {
    statusMessage.textContent = "Sign-in failed. Check your email and password.";
    return;
  }

  passwordInput.value = "";
});

signOutButton.addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    statusMessage.textContent = "Could not sign out. Please try again.";
  }
});
