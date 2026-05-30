import React from 'react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = '923001234567';
  const message = "Hello! I'm interested in your wall transformation services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <div className="whatsapp-pulse" />
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.004 0h-.008C7.174 0 .002 7.174.002 16.004c0 3.5 1.129 6.744 3.047 9.378L1.053 31.26l6.1-1.956c2.518 1.682 5.52 2.66 8.75 2.66h.008C24.734 31.964 31.9 24.788 31.9 15.962 31.9 7.152 24.78.004 16.004 0zm9.468 22.558c-.394 1.112-2.308 2.126-3.222 2.208-.832.074-1.88.106-3.034-.19-.7-.18-1.598-.42-2.748-.824-4.82-1.694-7.962-6.592-8.202-6.902-.24-.31-1.96-2.61-1.96-4.978 0-2.368 1.24-3.534 1.68-4.016.44-.482.96-.602 1.28-.602h.92c.296 0 .694-.112 1.084.828.398.96 1.36 3.328 1.48 3.568.12.24.2.52.04.84-.16.32-.24.52-.48.8-.24.28-.504.626-.72.84-.24.24-.49.502-.21.984.28.482 1.244 2.054 2.672 3.328 1.836 1.636 3.384 2.144 3.864 2.384.48.24.76.2 1.04-.12.28-.32 1.2-1.4 1.52-1.882.32-.482.64-.4 1.08-.24.44.16 2.8 1.32 3.28 1.56.48.24.8.36.92.56.12.2.12 1.152-.274 2.264z" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
