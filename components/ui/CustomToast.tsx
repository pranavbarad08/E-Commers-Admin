"use client";

import { Toaster } from "react-hot-toast";

export default function CustomToast() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      toastOptions={{
        // Default options for all toasts
        duration: 3000,
        style: {
          background: "linear-gradient(135deg, rgba(24, 24, 27, 0.95) 0%, rgba(39, 39, 42, 0.95) 100%)",
          color: "#fff",
          padding: "16px 20px",
          borderRadius: "16px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          fontSize: "14px",
          fontWeight: "500",
          maxWidth: "400px",
        },
        // Success toast (Cart & Wishlist)
        success: {
          duration: 2500,
          style: {
            background: "linear-gradient(135deg, rgba(24, 24, 27, 0.95) 0%, rgba(39, 39, 42, 0.95) 100%)",
            color: "#fff",
            padding: "16px 20px",
            borderRadius: "16px",
            border: "1px solid rgba(59, 130, 246, 0.3)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px rgba(59, 130, 246, 0.2), 0 0 0 1px rgba(59, 130, 246, 0.1)",
          },
          iconTheme: {
            primary: "#3b82f6",
            secondary: "#fff",
          },
        },
        // Error toast
        error: {
          duration: 3000,
          style: {
            background: "linear-gradient(135deg, rgba(24, 24, 27, 0.95) 0%, rgba(39, 39, 42, 0.95) 100%)",
            color: "#fff",
            padding: "16px 20px",
            borderRadius: "16px",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px rgba(239, 68, 68, 0.2), 0 0 0 1px rgba(239, 68, 68, 0.1)",
          },
          iconTheme: {
            primary: "#ef4444",
            secondary: "#fff",
          },
        },
        // Loading toast
        loading: {
          style: {
            background: "linear-gradient(135deg, rgba(24, 24, 27, 0.95) 0%, rgba(39, 39, 42, 0.95) 100%)",
            color: "#fff",
            padding: "16px 20px",
            borderRadius: "16px",
            border: "1px solid rgba(251, 191, 36, 0.3)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px rgba(251, 191, 36, 0.2), 0 0 0 1px rgba(251, 191, 36, 0.1)",
          },
          iconTheme: {
            primary: "#fbbf24",
            secondary: "#fff",
          },
        },
      }}
    />
  );
}
