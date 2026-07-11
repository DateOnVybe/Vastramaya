export function AnnouncementBar() {
  const messages = [
    "Complimentary shipping across India",
    "Signature keepsake packaging with every order",
    "New arrivals every Friday — join our newsletter",
  ];
  return (
    <div className="bg-primary text-primary-foreground text-[11px] uppercase tracking-[0.24em] py-2.5">
      <div className="container-luxe flex items-center justify-center gap-8 overflow-hidden">
        {messages.map((m, i) => (
          <span key={i} className={i === 0 ? "" : "hidden md:inline"}>· {m}</span>
        ))}
      </div>
    </div>
  );
}