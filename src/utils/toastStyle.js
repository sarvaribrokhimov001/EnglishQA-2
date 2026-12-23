export const toastStyle = {
  success: {
    background: "#16a34a",
    color: "#ffffff"
  },

  error: {
    background: "#dc2626",
    color: "#ffffff"
  },

  info: {
    background: "#2563eb",
    color: "#ffffff"
  }
};

export function showToast(message, type = "info") {
  if (typeof window === "undefined") {
    return;
  }

  const existing = document.querySelector(".englishqa-toast");

  if (existing) {
    existing.remove();
  }

  const toast = document.createElement("div");
  toast.className = "englishqa-toast";
  toast.textContent = message;

  Object.assign(toast.style, {
    ...toastStyle[type],
    position: "fixed",
    top: "24px",
    right: "24px",
    padding: "14px 20px",
    borderRadius: "10px",
    zIndex: "99999",
    fontSize: "14px",
    fontWeight: "600",
    boxShadow: "0 10px 30px rgba(0,0,0,.2)"
  });

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2500);
}