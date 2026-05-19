export default function WhatsAppButton() {
  return (
    <a
      href="https://web.whatsapp.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed bottom-4 right-4 sm:bottom-6 sm:right-6
        bg-green-500 text-white
        px-4 py-3 sm:px-5 sm:py-3
        rounded-full shadow-xl
        hover:bg-green-600 hover:scale-105
        transition duration-300
        text-sm sm:text-base font-semibold
        z-50
      "
    >
      WhatsApp
    </a>
  );
}