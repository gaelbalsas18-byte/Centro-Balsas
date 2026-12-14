
import {
  MessageCircle,
  Globe,
  ArrowUpRight
} from "lucide-react";

const socialLinks = [

  {
    name: "Instagram",
    href: "https://www.instagram.com/balsasdentalmx/",
    icon: "Instagram",
    color: "bg-transparent hover:bg-[#E1306C]"
  },

  {
    name: "Facebook",
    href: "https://www.facebook.com/BalsasDentalmx/",
    icon: "facebook",
    color: "bg-tranparent hover:bg-[#0866FF]",
  },

  {
    name: "WhatsApp",
    href: "https://wa.me/525520626475",
    icon: "whatsapp",
    color: "bg-transparent hover:bg-[#1EBE5D]",
  },

  {
    name: "TikTok",
    href: "https://www.tiktok.com/@balsasdental?lang=es",
    icon: "tiktok",
    color: "bg-transparent hover:bg-[#171717]", 
  },

  {
    name: "YouTube",
    href: "https://www.youtube.com/@balsasdental3594",
    icon: "youtube",
    color: "bg-tranparent hover:bg-[#CC0000]",
  },

];

  function SocialIcon ({name}: {name : string}) {
    const common = {
      width: 22,
      height: 22,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": true as const,
    };

  switch (name){
    case "Instagram":
      return (
         <svg {...common}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />

          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />

          <circle cx="17.5" cy="6.5" r="1.2" />
        </svg>
      );

    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-8h2.8l.4-3.1h-3.2V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.9H7v3.1h2.8v8h3.7Z" />
        </svg>
      );

    case "tiktok":
      return (
        <svg {...common}>
          <path d="M19.6 7.1a6.5 6.5 0 0 1-4-1.3v8.3a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.8 2.6V2.5h3.1c.2 2.1 1.8 3.9 4 4.2v.4Z" />
        </svg>
      );

    case "youtube":
      return (
        <svg {...common}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );

   case "whatsapp":
      return <MessageCircle size={22} />;

    default:
      return null;
  }
}

   export default function home(){
      return(

        <main
          className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#071b35] bg-cover bg-center px-5 py-12"
          style={{
            backgroundImage: "url('/images/fondo.jpg')",
          }}
          >

          <div className="absolute inset-0 bg-[#06172b]/65"/>

          <section className="relative z-10 flex w-full max-w-md flex-col items-center text-center">

            {/* Logotipo */}
            <div>
                <img
                className="translate-x-35"
                width="40%" 
                height="40%"
                src="/Balsasblanco.png"
                alt="Logo Balsas"/>
            </div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold tracking-[0.18em] text-white mt-6">
                BALSAS
              </h1>

              <p className="mt-2 text-xs font-medium tracking-[0.45em] text-white/80">
                DENTAL
              </p>
            </div>

            {/* Mensaje */}
            <h2 className="mb-6 text-4xl font-semibold text-white">
              El futuro comienza con nuevas ideas.
            </h2>

            <p className="mb-9 text-lg leading-relaxed text-white/75">
              Encuentra nuestras redes sociales y conoce más sobre Balsas Dental.
            </p>

            {/* Botones de redes sociales */}
              <div className="flex w-full flex-col gap-3">
                {socialLinks.map((social) => (
                <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar ${social.name} de Balsas Dental`}
                className={`group flex h-14 w-full items-center justify-between rounded-xl border border-white/20 px-5 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${social.color}`}
                >
                <span className="flex items-center gap-4">
                   <SocialIcon name={social.icon} />
                    <span className="font-semibold">{social.name}</span>
                </span>
            
                    <ArrowUpRight
                      size={18}
                      className="text-white/75 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                  ))}
               </div>

          {/* Página oficial */}
        <a
          href="https://balsasdental.com.mx/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-transparent px-5 font-semibold text-blue-500 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:text-white hover:shadow-xl"
        >
          <Globe size={20} />
          Página oficial Balsas Dental
          <ArrowUpRight size={18} />
        </a>

        {/* Pagina Tokuyama Fest */}
        <a
          href="https://balsasdental.com.mx/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-transparent px-5 font-semibold text-purple-500 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-purple-500 hover:text-white hover:shadow-xl"
        >
          <Globe size={20} />
          Tokuyama Fest
          <ArrowUpRight size={18} />
        </a>

        {/* Pagina Meeting */}
        <a
          href="https://balsasdental.com.mx/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-transparent px-5 font-semibold text-orange-500 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white hover:shadow-xl"
        >
          <Globe size={20} />
          Tokuyama International Meeting
          <ArrowUpRight size={18} />
        </a>

        {/* Pie de página */}
        <p className="mt-12 text-xs tracking-wide text-white/55">
          © 2027 Balsas Dental. Todos los derechos reservados.
        </p>

          </section>

        </main>
      )

    }
