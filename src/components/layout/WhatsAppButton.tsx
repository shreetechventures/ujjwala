import { MessageCircle } from "lucide-react";
export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hello%20Ujjawal%20Engineering%2C%20I%27d%20like%20to%20discuss%20a%20project."
      aria-label="Chat with Ujjawal Engineering on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-whatsapp text-white shadow-xl hover:animate-none"
    >
      <MessageCircle size={27} />
    </a>
  );
}
