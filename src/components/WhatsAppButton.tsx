const NUMBER = "255768507970"; // 0768 507 970
const MESSAGE = "Hello Namfua, I would like to know more about your work.";

/** Floating WhatsApp badge, bottom-right on every page. */
export default function WhatsAppButton() {
  return (
    <a
      className="wa"
      href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Namfua on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path fill="currentColor" d="M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.55 1.75 6.53L3 29l6.62-1.72a13 13 0 0 0 6.42 1.64h.01C23.24 28.92 29 23.1 29 15.9 29 8.77 23.23 3 16.04 3Zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.93 1.02 1.05-3.83-.25-.4a10.65 10.65 0 0 1-1.63-5.75C5.4 10.1 10.15 5.3 16.04 5.3c2.85 0 5.52 1.1 7.53 3.12a10.58 10.58 0 0 1 3.12 7.5c0 5.9-4.78 10.78-10.65 10.78Zm5.84-8.07c-.32-.16-1.9-.94-2.2-1.05-.29-.1-.5-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.68 0 1.58 1.15 3.1 1.31 3.32.16.21 2.27 3.46 5.5 4.85.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="wa-label">Chat with us</span>
    </a>
  );
}
