"use client"

import { useEffect, useState } from "react";

  import {
    ArrowUpRight,
    Globe,
    MessageCircle,
    BookOpen,
    CalendarDays,
    Sparkles,
  } from "lucide-react";

const socialLinks = [

  {
    name: "Instagram",
    href: "https://www.instagram.com/balsasdentalmx/",
    icon: "Instagram",
    hover: "hover:bg-gradient-to-r hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]",
  },

  {
    name: "Facebook",
    href: "https://www.facebook.com/BalsasDentalmx/",
    icon: "facebook",
    hover: "hover:bg-[#0866FF]",
  },

  {
    name: "TikTok",
    href: "https://www.tiktok.com/@balsasdental?lang=es",
    icon: "tiktok",
    hover: "hover:bg-[#171717]",
  },

  {
    name: "YouTube",
    href: "https://www.youtube.com/@balsasdental3594",
    icon: "youtube",
    hover: "hover:bg-[#CC0000]",
  },

  {
    name: "WhatsApp",
    href: "https://wa.me/525520626475",
    icon: "whatsapp",
    hover: "hover:bg-[#1EBE5D]",
  },

];

const featuredLinks = [

  {
    name: "Sitio oficial",
    description: "Conoce todo sobre Balsas Dental.",
    href: "https://balsasdental.com.mx/",
    icon: "web",
    color: "from-blue-500/20 to-cyan-400/5",
  },

/** 
  {
    name: "Tokuyama Fest",
    description: "Descubre nuestros eventos y experiencias.",
    href: "https://balsasdental.com.mx/",
    icon: "event",
    color: "from-fuchsia-500/20 to-purple-400/5",
  },
*/

  {
    name: "Tokuyama International Meeting",
    description: "Innovación y conocimiento odontológico.",
    href: "https://meeting.tokuyama.mx/",
    icon: "event",
    color: "from-orange-500/20 to-amber-400/5",
  },

];

function SocialIcon({ name }: { name: string }) {

  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "Instagram":
      return (
        <svg {...common}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />

          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="6.5" r="1.2" />
        </svg>
      );

    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z" />
        </svg>
      );

    case "tiktok":
      return (
        <svg {...common}>
          <path d="M19.6 7.1a5.7 5.7 0 0 1-3.8-1.5v8.1a5.8 5.8 0 1 1-5-5.7v3.1a2.8 2.8 0 1 0 2 2.7V2h3a5.7 5.7 0 0 0 3.8 3.8v1.3Z" />
        </svg>
      );

    case "youtube":
      return (
        <svg {...common}>
          <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1C.5 9 .5 12 .5 12s0 3 .5 4.9a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.9.5-4.9s0-3-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z" />
        </svg>
      );

    case "whatsapp":
      return <MessageCircle size={22} />;

    default:
      return null;
  }

}

  function FeaturedIcon({ name }: { name: string }) {
    if (name === "web") return <Globe size={23} />;
    if (name === "catalog") return <BookOpen size={23} />;
    return <CalendarDays size={23} />;
  }

  export default function Home() {

    const backgroundImages = [
    "/fondo1.jpeg",
    "/fondo2.jpeg",
    "/fondo3.jpeg",
  ];

  const [currentBackground, setCurrentBackground] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBackground((current) =>
        (current + 1) % backgroundImages.length
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);
  return (

    <main className="relative min-h-screen overflow-hidden bg-[#06172b] px-5 py-8 text-white md:px-10 md:py-12">

      {/* Carrusel de imágenes de fondo */}
      {backgroundImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center bg-fixed transition-opacity duration-1000 ${
            currentBackground === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url('${image}')` }}
        />
      ))}

      {/* Capa oscura */}

        <div className="absolute inset-0 bg-[#06172b]/30" />

      {/* Fondo y efectos */}

      <div className="absolute inset-0 bg-[#06172b]/60" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-500/15 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Encabezado */}

        <header className="mb-12 flex items-center justify-between">
          <img
            src="/Balsasblanco.png"
            alt="Balsas Dental"
            className="h-auto w-36 object-contain md:w-30"
          />
        </header>

        {/* Contenido principal */}

        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* Presentación */}

          <section className="pt-2 lg:pt-2">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-medium tracking-wider text-blue-500">
              <Sparkles size={15} />
              INNOVACIÓN QUE TRANSFORMA
            </div>

            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              El futuro comienza con{" "}
                nuevas ideas.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-white/65 md:text-lg">
              Conectamos innovación, tecnología y conocimiento para impulsar
              el futuro de la odontología.
            </p>

            {/* Redes sociales */}

            <div>
              <p className="mb-4 text-sm font-semibold tracking-widest text-white/80 mt-6">
                CONECTA CON BALSAS
              </p>

              <div className="grid max-w-md grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex h-14 items-center justify-between rounded-xl border border-white/15 bg-white/[0.06] px-4 text-white/85 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:text-white hover:shadow-xl ${social.hover} ${
                      social.name === "WhatsApp" ? "col-span-2" : ""
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <SocialIcon name={social.icon} />
                      <span className="text-sm font-medium">
                        {social.name}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    />

                  </a>

                ))}

              </div>

            </div>

          </section>

          {/* Portal de accesos */}
          <section>

            <div className="mb-5">

              <p className="text-xs font-semibold tracking-[0.25em]">
                EXPLORA BALSAS
              </p>

              <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                Todo en un solo lugar.
              </h2>

              <p className="mt-2 text-sm leading-6 text-white/55">
                Accede a nuestras plataformas, productos y experiencias.
              </p>

            </div>

            <div className="grid gap-3 sm:grid-cols-2">

              {featuredLinks.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative min-h-40 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.color} p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-2xl`}
                >

                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/5 blur-2xl transition-all duration-500 group-hover:bg-white/15" />

                  <div className="relative flex h-full flex-col justify-between gap-7">

                    <div className="flex items-start justify-between">

                      <div className="rounded-xl border border-white/15 bg-white/10 p-3 text-cyan-100">
                        <FeaturedIcon name={item.icon} />

                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                      />

                    </div>

                    <div>

                      <h3 className="text-base font-semibold text-white">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm leading-5 text-white/55">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </a>

              ))}

            </div>

            {/* Mensaje inferior */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">

              <p className="text-sm leading-6 text-white/65">

                <span className="font-semibold text-white">

                  Balsas Dental.

                </span>{" "}

                Comprometidos con acercarte a las mejores soluciones para la
                odontología.

              </p>

            </div>

          </section>

        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-white/40 md:flex-row md:text-left">

          <p>© 2027 Balsas Dental. Todos los derechos reservados.</p>

          <p className="tracking-widest">INNOVACIÓN · TECNOLOGÍA · ODONTOLOGÍA</p>

        </footer>

      </div>

    </main>
  );
}