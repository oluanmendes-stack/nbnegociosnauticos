const WHATSAPP_NUMBER = "5592992847822"; // International format: 55 + 92 + 99284-7822

export function WhatsAppButton() {
  const handleClick = () => {
    const message = "Olá! Gostaria de mais informações sobre seus barcos.";
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 z-40 flex items-center justify-center animate-bounce"
      title="Contato via WhatsApp"
    >
      <img
        src="https://cdn.builder.io/api/v1/image/assets%2F60763fb316bb494498e6339540a33d2e%2F678acbbe7e3046849b761b41d71adea8?format=webp&width=800&height=1200"
        alt="WhatsApp"
        className="w-12 h-12"
      />
    </button>
  );
}
