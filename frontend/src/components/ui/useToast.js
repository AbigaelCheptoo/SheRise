// src/components/ui/useToast.js
import { ToastPrimitive } from "./toast";

export function toast({ title, description }) {
  const root = document.createElement("div");
  document.body.appendChild(root);

  root.innerHTML = `
    <div class="fixed bottom-5 right-5 z-50">
      <div class="bg-purple-600 text-white p-4 rounded-lg shadow-lg">
        <strong>${title}</strong>
        <p>${description}</p>
      </div>
    </div>
  `;

  setTimeout(() => {
    document.body.removeChild(root);
  }, 3000);
}
export default toast;