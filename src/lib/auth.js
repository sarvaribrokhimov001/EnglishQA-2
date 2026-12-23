"use client";

const TOKEN_KEY = "englishqa_token";
const USER_KEY = "englishqa_user";

export const ADMIN_USERNAME = "admin";
export const ADMIN_PASSWORD = "admin123";

export function login(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const token = `EnglishQA-${Date.now()}-${Math.random().toString(36).substring(2)}`;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, username);

    return {
      success: true,
      token
    };
  }

  return {
    success: false,
    message: "Username or password is incorrect."
  };
}

export function getToken() {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function getUser() {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem(USER_KEY);
}

export function logout() {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
export { TOKEN_KEY };