import { Github, Linkedin, Facebook } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/Abra24-Ro",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/robinson-ojeda-9273a4346",
      icon: Linkedin,
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/rz.oj.ninboj.ron.ba/",
      icon: Facebook,
    },
  ];

  return (
    <footer className="border-t border-neutral-200 bg-white mt-auto">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Derechos de autor */}
          <p className="text-sm font-light text-neutral-500 tracking-wide">
            © {currentYear} Todos los derechos reservados
          </p>

          {/* Enlaces sociales */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-400 hover:text-neutral-900 hover:border-neutral-900 transition-all duration-200 hover:shadow-sm"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
