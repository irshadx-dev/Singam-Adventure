const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Rooms", "#rooms"],
  ["Party Hall", "#party-hall"],
  ["Adventure", "#adventure"],
  ["Gallery", "#gallery"],
  ["Contact", "#contact"]
];

export default function Footer() {
  return (
    <footer className="bg-jungle px-5 py-12 text-white sm:px-8 lg:px-12">
      <div className="container-resort grid gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h2 className="font-display text-3xl font-bold">Singam Homestay Adventure</h2>
          <p className="mt-3 text-white/70">Homestay • Party Hall • Swimming Pool • Water Adventure</p>
          <p className="mt-5 text-white/70">Padubidri, Karnataka</p>
          <a href="tel:9980377951" className="mt-2 inline-block font-bold text-white hover:text-pool">Phone: 9980377951</a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 md:text-right">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-semibold text-white/70 transition hover:text-white">
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="container-resort mt-10 border-t border-white/10 pt-6 text-sm text-white/55">
        © 2026 Singam Homestay Adventure. All rights reserved.
      </div>
    </footer>
  );
}
