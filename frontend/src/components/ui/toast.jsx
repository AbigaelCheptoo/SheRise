// src/components/ui/toast.jsx
import * as React from "react";

export const Toast = ({ children, onOpenChange }) => {
  const [open, setOpen] = React.useState(true);

  const handleClose = () => {
    setOpen(false);
    if (onOpenChange) onOpenChange(false);
  };

  if (!open) return null;

  return (
    <div className="fixed top-6 right-6 w-80 z-50">
      <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-4 animate-slide-in">
        {children}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export const ToastTitle = ({ children }) => (
  <h4 className="font-semibold text-gray-800 mb-1">{children}</h4>
);

export const ToastDescription = ({ children }) => (
  <p className="text-gray-600 text-sm">{children}</p>
);

export const ToastClose = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
  >
    ✕
  </button>
);

// ToastViewport ensures all toasts appear in the right place
export const ToastViewport = () => (
  <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50" />
);
