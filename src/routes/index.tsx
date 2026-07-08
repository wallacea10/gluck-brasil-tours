import { createFileRoute } from "@tanstack/react-router";
import edvanMax from "@/assets/quem-somos.jpg.asset.json";
import heroVideo from "@/assets/hero-home.mp4.asset.json";
import logoGluck from "@/assets/logo-gluck-transparent.png";
import destBrasil from "@/assets/dest-brasil.jpg";
import galGuatemala from "@/assets/gallery-guatemala.jpg";
import galRio from "@/assets/gallery-rio-biblioteca.jpg";
import galVenezuela from "@/assets/gallery-venezuela.jpg";
import galCaparao from "@/assets/gallery-caparao.jpg";
import galCarneiros from "@/assets/gallery-carneiros.jpg";
import diffCuradoria from "@/assets/diff-curadoria.mp4.asset.json";
import diffRede from "@/assets/diff-rede.mp4.asset.json";
import diffEspecialistas from "@/assets/diff-especialistas.mp4.asset.json";
import diffGrupos from "@/assets/diff-grupos.mp4.asset.json";
import promoBuenos from "@/assets/buenos-aires.png.asset.json";
import promoAruba from "@/assets/aruba.png.asset.json";
import promoGramado from "@/assets/gramado.png.asset.json";
import serviceTango from "@/assets/service-tango.jpeg.asset.json";
import serviceRoteiros from "@/assets/service-roteiros.jpeg.asset.json";
import servicePlanejamento from "@/assets/service-planejamento.jpeg.asset.json";
import certCadastur from "@/assets/cert-cadastur.png.asset.json";
import certBrasil from "@/assets/cert-brasil-new.png.asset.json";
import certEmbratur from "@/assets/cert-embratur.png.asset.json";
import certAbav from "@/assets/cert-abav.png.asset.json";
import newsletterAtacama from "@/assets/newsletter-atacama-new.png.asset.json";
import gluckLogoRound from "@/assets/gluck-logo-round.png.asset.json";
import gluckLogoInsta from "@/assets/gluck-logo-insta-clean.png.asset.json";
import igFoz from "@/assets/ig-foz-iguacu.jpg.asset.json";
import igMaldivas from "@/assets/ig-maldivas.jpg.asset.json";
import igLencois from "@/assets/ig-lencois.jpg.asset.json";
import igMarrocos from "@/assets/ig-marrocos.jpg.asset.json";
import igNy from "@/assets/ig-ny-liberdade.jpg.asset.json";
import igAlgodoes from "@/assets/ig-algodoes-bahia.jpg.asset.json";
import igColonial from "@/assets/ig-cidade-colonial.jpg.asset.json";
import igAngama from "@/assets/ig-angama-mara.jpg.asset.json";
import igCanion from "@/assets/ig-canion-verde.jpg.asset.json";
import igNamorados from "@/assets/ig-namorados.jpg.asset.json";
import igRio from "@/assets/ig-rio-dois-irmaos.jpg.asset.json";
import partnerCvc from "@/assets/partner-cvc.png.asset.json";
import partnerGol from "@/assets/partner-gol.png.asset.json";
import partnerAzul from "@/assets/partner-azul.png.asset.json";
import partnerAmerican from "@/assets/partner-american.png.asset.json";
import partnerEmirates from "@/assets/partner-emirates.png.asset.json";
import partnerAzulViagens from "@/assets/partner-azul-viagens.png.asset.json";
import partnerExpedia from "@/assets/partner-expedia.png.asset.json";
import partnerQatar from "@/assets/partner-qatar.png.asset.json";
import partnerCosta from "@/assets/partner-costa.png.asset.json";
import partnerHyatt from "@/assets/partner-hyatt.png.asset.json";
import partnerAirfrance from "@/assets/partner-airfrance.png.asset.json";
import partnerDbbahn from "@/assets/partner-dbbahn.png.asset.json";
import partnerRca from "@/assets/partner-rca.png.asset.json";
import partnerPatria from "@/assets/partner-patria.png.asset.json";
import partnerCativa from "@/assets/partner-cativa.png.asset.json";
import partnerDiversa from "@/assets/partner-diversa.png.asset.json";
import partnerBrt from "@/assets/partner-brt.png.asset.json";
import partnerViacapi from "@/assets/partner-viacapi.png.asset.json";
import partnerKangaroo from "@/assets/partner-kangaroo.png.asset.json";
import partnerTgk from "@/assets/partner-tgk.png.asset.json";
import partnerFlot from "@/assets/partner-flot.png.asset.json";
import partnerMsc from "@/assets/partner-msc.png.asset.json";
import {
  Globe2,
  MessageCircle,
  Mail,
  Phone,
  Instagram,
  Star,
  Clock,
  Menu,
  X,
  Send,
  MapPin,
  ChevronDown,


} from "lucide-react";
import { useState, useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { subscribeNewsletter } from "@/lib/newsletter.functions";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Glück Brasil Tours | Viagens com excelência" },
      {
        name: "description",
        content:
          "Agência de viagens especializada em roteiros personalizados, pacotes completos e experiências exclusivas no Brasil e no exterior.",
      },
      {
        name: "keywords",
        content:
          "Glück Brasil Tours, agência de viagens, viagens personalizadas, pacotes de viagens, turismo, viagens internacionais, viagens em grupo, Belo Horizonte, roteiros exclusivos",
      },
      { property: "og:title", content: "Glück Brasil Tours | A arte de viajar com excelência" },
      {
        property: "og:description",
        content:
          "Planeje sua próxima viagem com uma agência especializada em experiências exclusivas, roteiros personalizados e atendimento completo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://gluck-dream-trips.lovable.app/" },
      { property: "og:image", content: "https://gluck-dream-trips.lovable.app/__l5e/assets-v1/85153f4b-918d-49e6-abe0-4f365e2881d3/gluck-logo-round.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Glück Brasil Tours | A arte de viajar com excelência" },
      { name: "twitter:description", content: "Planeje sua próxima viagem com uma agência especializada em experiências exclusivas, roteiros personalizados e atendimento completo." },
      { name: "twitter:image", content: "https://gluck-dream-trips.lovable.app/__l5e/assets-v1/85153f4b-918d-49e6-abe0-4f365e2881d3/gluck-logo-round.png" },
    ],
    links: [
      { rel: "canonical", href: "https://gluck-dream-trips.lovable.app/" },
    ],
  }),
  component: Landing,
});

const WHATSAPP_MSG = encodeURIComponent(
  "Olá, vim pelo site da Glück Brasil Tours e gostaria de planejar minha próxima viagem.",
);
const WHATSAPP_URL = `https://wa.me/5531999907861?text=${WHATSAPP_MSG}`;
const IG_URL = "https://www.instagram.com/gluckbrasiltours";
const PHONE_TEL = "tel:+5531999907861";
const EMAIL_MAILTO = "mailto:info@gluckbrasil.com";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <Hero />
      <Reveal as="div" variant="fade-up"><About /></Reveal>
      <Reveal as="div" variant="fade-up"><ServicesSection /></Reveal>
      <Reveal as="div" variant="fade-up"><Differentials /></Reveal>
      <Reveal as="div" variant="fade-up"><Promotions /></Reveal>
      <Reveal as="div" variant="fade-up"><Partners /></Reveal>
      <Reveal as="div" variant="fade-up"><Testimonials /></Reveal>
      <Reveal as="div" variant="fade-up"><InstagramSection /></Reveal>
      <Reveal as="div" variant="fade-up"><Newsletter /></Reveal>
      <Footer />
    </div>
  );
}

function Logo({ light = false, size = "default" }: { light?: boolean; size?: "default" | "large" }) {
  return (
    <img
      src={logoGluck}
      alt="Glück Brasil Tours"
      className={`${size === "large" ? "h-16 sm:h-20" : "h-[52px] sm:h-[58px]"} w-auto object-contain [filter:brightness(1.15)_saturate(1.6)_contrast(1.1)] ${
        light
          ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          : "drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
      }`}
    />
  );
}

/* ============ NAVBAR — transparent at top, glass on scroll ============ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#promocoes", label: "Destinos" },
    { href: "#contato", label: "Contato" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[rgba(248,245,241,0.78)] backdrop-blur-xl border-b border-[rgba(62,39,35,0.08)] py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center">
            {scrolled ? <Logo /> : <Logo light />}
          </a>
          <nav className="hidden items-center gap-9 text-[13px] font-medium tracking-wide md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`link-underline ${scrolled ? "text-foreground hover:text-primary" : "text-white/95 hover:text-white"}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] border transition-all ${
                scrolled
                  ? "border-foreground/80 text-foreground hover:bg-primary hover:border-primary hover:text-primary-foreground"
                  : "border-white/60 text-white hover:bg-primary hover:border-primary hover:text-primary-foreground"
              }`}
            >
              Fale Conosco
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Abrir menu"
            className={`inline-flex h-10 w-10 items-center justify-center md:hidden ${
              scrolled ? "text-foreground" : "text-white"
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[rgba(62,39,35,0.97)] backdrop-blur-sm md:hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <Logo light />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-10 w-10 items-center justify-center text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-12 flex flex-col items-center gap-7 text-xl font-serif text-white">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-gold mt-6"
            >
              Fale Conosco
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden h-[100svh] min-h-[640px] w-full">
      <div className="absolute inset-0 -z-10">
        <video
          src={heroVideo.url}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#3E2723]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3E2723]/40 via-transparent to-[#3E2723]/85" />
      </div>

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <div className="animate-hero-reveal" style={{ animationDelay: "200ms" }}>
          <span className="eyebrow text-primary">Glück Brasil Tours · Desde 2018</span>
        </div>
        <h1
          className="mt-6 max-w-5xl font-serif text-[2.5rem] font-normal leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.5rem] animate-hero-reveal"
          style={{ animationDelay: "450ms", textShadow: "0 4px 24px rgba(0,0,0,0.5)" }}
        >
          A arte de viajar
          <br />
          <em className="font-serif italic text-primary">com excelência</em>
        </h1>
        <p
          className="mt-8 max-w-2xl text-sm font-light leading-relaxed text-white/90 sm:text-base md:text-lg animate-hero-reveal"
          style={{ animationDelay: "700ms", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
        >
          Há quase uma década desenhamos jornadas exclusivas para quem busca o
          extraordinário. Curadoria, sofisticação e o padrão internacional que sua viagem merece.
        </p>
        <div
          className="mt-12 flex flex-wrap items-center justify-center gap-4 animate-hero-reveal"
          style={{ animationDelay: "950ms" }}
        >
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Solicitar Cotação
          </a>
          <a href="#sobre" className="btn-gold-outline">
            Nossa História
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#sobre"
        aria-label="Rolar para baixo"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/80 hover:text-primary"
      >
        <span className="eyebrow text-[10px]">Descobrir</span>
        <div className="relative h-10 w-[1px] overflow-hidden bg-white/30">
          <span className="absolute inset-x-0 top-0 h-3 bg-primary animate-scroll-ind" />
        </div>
        <ChevronDown className="h-4 w-4 animate-float-y" />
      </a>
    </section>
  );
}

/* ============ ABOUT ============ */
function About() {
  return (
    <section id="sobre" className="bg-background">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">Quem Somos</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Uma Jornada que <em className="italic text-primary/90">começou na Alemanha.</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <div className="mt-8 h-[1px] w-16 bg-primary" />
          </Reveal>
          <Reveal variant="blur-in" delay={220}>
            <p className="mt-8 max-w-xl text-base font-light leading-[1.85] text-muted-foreground sm:text-[17px]">
              Nossa jornada começou em Munique, na Alemanha, onde absorvemos a
              eficiência e o padrão de qualidade que hoje definem a essência da
              Glück Brasil Tours.
            </p>
          </Reveal>
          <Reveal variant="blur-in" delay={300}>
            <p className="mt-5 max-w-xl text-base font-light leading-[1.85] text-muted-foreground sm:text-[17px]">
              Sob a direção de{" "}
              <strong className="font-semibold text-foreground">Edvan Max</strong>, um
              mineiro de Belo Horizonte, especialista com 20 anos do Turismo e
              experiência em mais de 35 países, somos uma agência completa que
              entrega segurança e conhecimento profundo em cada etapa da sua
              viagem.
            </p>
          </Reveal>
          <Reveal variant="fade-up" delay={400}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a href="#promocoes" className="btn-gold">
                Ver Destinos
              </a>
              <a
                href="#servicos"
                className="link-underline text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground self-center"
              >
                Nossos Serviços
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal variant="fade-left" delay={200} className="relative mx-auto w-[88%] md:w-full md:max-w-[440px] md:justify-self-end">
          <div className="pointer-events-none absolute -inset-8 -z-10 bg-secondary/60 blur-3xl animate-blob" />
          <div className="relative p-2 rounded-tl-[5rem] rounded-tr-[2rem] rounded-br-[5rem] rounded-bl-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-primary/30 shadow-[0_30px_60px_-20px_rgba(62,39,35,0.45)]">
            <div className="relative overflow-hidden rounded-tl-[4.5rem] rounded-tr-[1.5rem] rounded-br-[4.5rem] rounded-bl-[1.5rem] ring-1 ring-primary/60 ring-offset-2 ring-offset-background/0">
              <img
                src={edvanMax.url}
                alt="Edvan Max — Glück Brasil Tours"
                className="aspect-[3/4] w-full object-cover animate-bob"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#3E2723]/85 via-transparent to-transparent p-8">
                <div className="font-serif text-2xl italic text-white">Edvan Max</div>
                <div className="eyebrow mt-2 text-primary">Fundador & Diretor</div>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

/* ============ SERVICES ============ */
function ServicesSection() {
  const services = [
    {
      img: serviceRoteiros.url,
      title: "Roteiros Personalizados",
      desc: "Itinerários sob medida para viajantes que buscam experiências únicas, respeitando o ritmo e as preferências individuais de cada cliente.",
      position: "object-center",
    },
    {
      img: serviceTango.url,
      title: "Pacotes de Viagens",
      desc: "Pacotes cuidadosamente planejados para proporcionar conforto, praticidade e tranquilidade. Cuidamos de toda a organização da viagem para que você aproveite cada momento com segurança, qualidade e excelente custo-benefício.",
      position: "object-center",
    },
    {
      img: servicePlanejamento.url,
      title: "Planejamento Completo",
      desc: "Cuidamos de todos os detalhes: passagens aéreas com as melhores condições, hospedagens selecionadas, transfers, seguro viagem e experiências exclusivas.",
      position: "object-center",
    },
  ];

  return (
    <section id="servicos" className="relative isolate overflow-hidden bg-brown text-brown-foreground">
      <div className="relative mx-auto max-w-[1440px] px-6 py-24 md:py-32">
        <div className="text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">O que oferecemos</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Nossos <em className="italic text-primary">serviços</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-white/75">
              Soluções completas para cada etapa da sua viagem.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              as="article"
              delay={i * 120}
              key={s.title}
              className="group relative p-1.5 rounded-tl-[5rem] rounded-tr-[2rem] rounded-br-[5rem] rounded-bl-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-primary/30 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)] min-h-[440px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-tl-[4.5rem] rounded-tr-[1.5rem] rounded-br-[4.5rem] rounded-bl-[1.5rem] ring-1 ring-primary/50">
                <img
                  src={s.img}
                  alt={s.title}
                  className={`absolute inset-0 h-full w-full object-cover ${s.position} transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110`}
                />
                {/* Multi-layer overlay for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1310]/95 via-[#1a1310]/55 to-[#1a1310]/15" />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="relative z-10 flex h-full flex-col items-center justify-end p-8 text-center">
                  <div className="h-[1px] w-10 bg-primary transition-all duration-500 group-hover:w-20" />
                  <h3 className="mt-5 font-serif text-2xl font-normal text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.6)] sm:text-3xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.7)] max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100 sm:max-h-40 sm:opacity-100">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  );
}

/* ============ DIFFERENTIALS ============ */
function Differentials() {
  const items = [
    {
      video: diffCuradoria.url,
      title: "Curadoria especializada",
      desc: "Selecionamos criteriosamente cada hotel, parceiro e serviço. Não apenas reservamos; desenhamos logísticas que garantem o seu conforto.",
    },
    {
      video: diffRede.url,
      title: "Rede de contatos",
      desc: "Através de conexões diretas com fornecedores exclusivos ao redor do globo, garantimos tarifas e acessos privilegiados.",
    },
    {
      video: diffEspecialistas.url,
      title: "Especialistas locais",
      desc: "Conhecemos pessoalmente centenas de destinos pelo mundo, com autoridade em Brasil e América Latina — de refúgios naturais a metrópoles vibrantes.",
    },
    {
      video: diffGrupos.url,
      title: "Grupos exclusivos",
      desc: "Operamos grupos de viagem durante todo o ano para os destinos mais desejados do mundo, com acompanhamento especializado.",
    },
  ];
  return (
    <section id="diferenciais" className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:py-32">
        <div className="text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">Por que nós</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Nossos <em className="italic text-primary">diferenciais</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              O que faz a Glück Brasil Tours ser referência em viagens de excelência.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              as="article"
              delay={i * 100}
              key={it.title}
              className="group relative p-1.5 rounded-tl-[5rem] rounded-tr-[2rem] rounded-br-[5rem] rounded-bl-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-primary/30 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)]"
            >
              <div className="relative h-full overflow-hidden rounded-tl-[4.5rem] rounded-tr-[1.5rem] rounded-br-[4.5rem] rounded-bl-[1.5rem] ring-1 ring-primary/50 min-h-[360px] sm:min-h-[420px]">
                <video
                  src={it.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1310]/95 via-[#1a1310]/40 to-[#1a1310]/10" />
                <div className="relative z-10 flex h-full flex-col justify-end p-8">
                  <div className="h-[1px] w-10 bg-primary transition-all duration-500 group-hover:w-24" />
                  <h3 className="mt-5 font-serif text-2xl font-normal text-white sm:text-3xl">
                    {it.title}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-white/90 sm:text-base">
                    {it.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ PROMOTIONS ============ */
function Promotions() {
  const offers = [
    {
      img: promoBuenos.url,
      name: "Buenos Aires · Réveillon",
      location: "Buenos Aires · Argentina · SuMa Recoleta Hotel",
      duration: "7 noites · Saída 27 Dez 2026",
      price: "A partir de 10x R$ 591",
      badge: "Réveillon",
      guide: false,
      special: true,
      desc: "Bloqueio aéreo Latam saindo de Confins, 7 noites com café da manhã e traslado in/out. + taxas de embarque por pessoa.",
    },
    {
      img: promoAruba.url,
      name: "Aruba · Férias de Janeiro",
      location: "Aruba · Courtyard by Marriott Aruba Resort",
      duration: "7 noites · Saída 12 Jan 2027",
      price: "A partir de 10x R$ 1.471",
      badge: "Férias",
      guide: false,
      special: true,
      desc: "Bloqueio aéreo Latam de Guarulhos, 7 noites com café da manhã, traslado in/out e seguro viagem. + taxas de embarque por pessoa.",
    },
    {
      img: promoGramado.url,
      name: "Gramado",
      location: "Gramado · Serra Gaúcha · Hotel Laghetto Siena",
      duration: "4 noites · Saída 09/09/2026",
      price: "A partir de 10x R$ 171",
      badge: "Oferta Especial",
      guide: false,
      special: true,
      desc: "Bloqueio aéreo Gol saindo de Congonhas, 4 noites de hospedagem com café da manhã e traslado in/out. + taxas de embarque por pessoa.",
    },
  ];
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="promocoes" className="relative isolate overflow-hidden bg-secondary">
      <div className="relative mx-auto max-w-[1440px] px-6 py-24 md:py-32">
        <div className="text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">Ofertas selecionadas</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Destinos em <em className="italic text-primary">destaque</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              Roteiros cuidadosamente selecionados, com condições especiais
              para você embarcar na próxima viagem dos seus sonhos.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 px-2 sm:px-10">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent>
              {offers.map((o) => (
                <CarouselItem key={o.name} className="md:basis-1/2 lg:basis-1/3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-[2.5rem] bg-background shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-card)]"
                  >
                    <img
                      src={o.img}
                      alt={o.name}
                      loading="lazy"
                      className="block h-auto w-full object-contain"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3E2723]/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex -left-4 lg:-left-12 border-foreground/30" />
            <CarouselNext className="hidden sm:flex -right-4 lg:-right-12 border-foreground/30" />
          </Carousel>


          <div className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                aria-label={`Ir para slide ${i + 1}`}
                onClick={() => api?.scrollTo(i)}
                className={`h-[2px] transition-all duration-500 ${
                  i === current ? "w-10 bg-primary" : "w-4 bg-foreground/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============ PARTNERS ============ */
function Partners() {
  const partners = [
    { src: partnerCvc.url, name: "CVC" },
    { src: partnerGol.url, name: "GOL" },
    { src: partnerAzul.url, name: "Azul" },
    { src: partnerAmerican.url, name: "American Airlines" },
    { src: partnerEmirates.url, name: "Emirates" },
    { src: partnerAzulViagens.url, name: "Azul Viagens" },
    { src: partnerExpedia.url, name: "Expedia" },
    { src: partnerQatar.url, name: "Qatar Airways" },
    { src: partnerCosta.url, name: "Costa" },
    { src: partnerHyatt.url, name: "Hyatt" },
    { src: partnerAirfrance.url, name: "Air France KLM" },
    { src: partnerDbbahn.url, name: "DB Bahn" },
    { src: partnerRca.url, name: "RCA Turismo" },
    { src: partnerPatria.url, name: "Pátria Operadora" },
    { src: partnerCativa.url, name: "Cativa Operadora" },
    { src: partnerDiversa.url, name: "Diversa Turismo" },
    { src: partnerBrt.url, name: "BRT Operadora" },
    { src: partnerViacapi.url, name: "Viacapi Operadora" },
    { src: partnerKangaroo.url, name: "Kangaroo Tours" },
    { src: partnerTgk.url, name: "TGK Travel" },
    { src: partnerFlot.url, name: "FLOT Viagens" },
    { src: partnerMsc.url, name: "MSC" },
  ];
  return (
    <section className="relative bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:py-20">
        <div className="text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">Parceiros oficiais</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mx-auto mt-5 max-w-4xl font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Uma <em className="italic text-primary">Rede Global</em> de Parceiros para Tornar Cada Viagem Inesquecível
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              Selecionamos cuidadosamente operadoras, companhias aéreas, redes hoteleiras e fornecedores reconhecidos nacional e internacionalmente para proporcionar segurança, qualidade e experiências memoráveis em cada destino.
            </p>
          </Reveal>
        </div>

        <div className="mt-10">
          <Carousel
            opts={{ align: "start", loop: true, dragFree: true }}
            plugins={[
              Autoplay({
                delay: 1800,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
                playOnInit: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-6">
              {partners.map((p) => (
                <CarouselItem
                  key={p.name}
                  className="pl-6 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                >
                  <div className="group flex h-20 items-center justify-center sm:h-24">
                    <img
                      src={p.src}
                      alt={p.name}
                      loading="lazy"
                      className="max-h-12 sm:max-h-14 w-auto object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_6px_18px_rgba(0,0,0,0.18)]"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

/* ============ TESTIMONIALS ============ */
function Testimonials() {
  const tests = [
    { client: "Mariana Albuquerque", name: "Europa, Março de 2026", text: "Viagem impecável do início ao fim." },
    { client: "Rafael e Camila Andrade", name: "Cancún, Maio de 2026", text: "Organizaram nossa lua de mel no Caribe. Cada detalhe foi pensado. Recomendo demais!" },
    { client: "Família Monteiro", name: "Orlando, Janeiro de 2026", text: "O pacote foi completo e muito bem planejado. Cada detalhe superou nossas expectativas." },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <img src={galCaparao} alt="" className="h-full w-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-background/85" />
      </div>
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:py-32">
        <div className="text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">Histórias reais</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <em className="italic text-primary">Depoimentos</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              Mais do que vender viagens, realizamos sonhos e colecionamos
              memórias inesquecíveis.
            </p>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {tests.map((t, idx) => (
            <Reveal as="div" delay={idx * 120} key={t.name}>
              <figure className="h-full bg-card p-9 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[var(--shadow-card)]">
                <div className="flex text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-serif text-lg italic leading-relaxed text-foreground/90">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <div className="font-serif text-base italic text-foreground">
                      {t.client}
                    </div>
                    <div className="eyebrow mt-1 text-[11px] text-muted-foreground">
                      {t.name}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ INSTAGRAM ============ */
function InstagramSection() {
  const photos = [
    { src: igFoz.url, alt: "Cataratas do Iguaçu" },
    { src: igMaldivas.url, alt: "Maldivas" },
    { src: igLencois.url, alt: "Lençóis Maranhenses" },
    { src: igMarrocos.url, alt: "Marrocos Ancestral" },
    { src: igNy.url, alt: "Nova York" },
    { src: igAlgodoes.url, alt: "Praia dos Algodões — Bahia" },
    { src: igColonial.url, alt: "Cidade colonial" },
    { src: igAngama.url, alt: "Grande Migração — Angama Mara" },
  ];
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:py-32">
        <div className="flex flex-col items-center text-center">
          <Reveal variant="blur-in">
            <span className="eyebrow text-primary">@gluckbrasiltours</span>
          </Reveal>
          <Reveal variant="blur-in" delay={80}>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Siga-nos no <em className="italic text-primary">Instagram</em>
            </h2>
          </Reveal>
          <Reveal variant="blur-in" delay={160}>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              Acompanhe os bastidores das nossas viagens e
              inspire-se para sua próxima jornada.
            </p>
          </Reveal>
        </div>

        <Reveal variant="fade-up" delay={200}>
          <div className="mx-auto mt-14 rounded-[2.5rem] bg-card p-6 shadow-[var(--shadow-card)] sm:p-10">
            {/* Instagram card header */}
            <div className="flex items-center justify-between pb-6">
              <div className="flex items-center gap-4">
                <img
                  src={gluckLogoInsta.url}
                  alt="Glück Brasil Tours"
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/40"
                />
                <div className="text-left">
                  <div className="text-lg font-semibold text-foreground">gluckbrasiltours</div>
                  <div className="text-sm text-muted-foreground">Glück Brasil Tours</div>
                </div>
              </div>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Seguir
              </a>
            </div>

            {/* Photo grid — two rows, larger images */}
            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {photos.slice(0, 8).map((p, i) => (
                <a
                  key={i}
                  href={IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden rounded-2xl"
                >
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#3E2723]/0 transition-colors duration-300 group-hover:bg-[#3E2723]/50">
                    <Instagram className="h-7 w-7 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 text-center">
          <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">
            <Instagram className="h-4 w-4" /> Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============ NEWSLETTER — split image + form ============ */
function Newsletter() {
  const subscribe = useServerFn(subscribeNewsletter);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", aceite: false });

  const validate = () => {
    if (!form.nome.trim()) return "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return "E-mail inválido.";
    if ((form.telefone.match(/\d/g) ?? []).length < 10) return "Telefone deve ter pelo menos 10 dígitos.";
    if (!form.aceite) return "É necessário aceitar o recebimento de novidades.";
    return null;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setErrorMsg(err); setStatus("error"); return; }
    setStatus("loading");
    setErrorMsg(null);
    try {
      await subscribe({ data: {
        nome: form.nome.trim(),
        email: form.email.trim(),
        telefone: form.telefone.trim(),
        aceite: true,
      } });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg("Não foi possível enviar sua inscrição agora. Tente novamente em alguns instantes.");
      setStatus("error");
    }
  };

  return (
    <section id="newsletter" className="bg-background pb-12 md:pb-16">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 md:grid-cols-2 md:gap-12 md:px-10">
        <Reveal as="div" variant="fade-right" className="relative h-full">
          <div className="relative h-full p-2 rounded-tl-[5rem] rounded-tr-[2rem] rounded-br-[5rem] rounded-bl-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-primary/30 shadow-[0_30px_60px_-20px_rgba(62,39,35,0.45)]">
            <div className="relative h-full min-h-[400px] overflow-hidden rounded-tl-[4.5rem] rounded-tr-[1.5rem] rounded-br-[4.5rem] rounded-bl-[1.5rem] ring-1 ring-primary/60 ring-offset-2 ring-offset-background/0 md:min-h-[520px]">
              <img
                src={newsletterAtacama.url}
                alt="Deserto do Atacama ao entardecer"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-10 sm:p-14">
                <span className="eyebrow text-primary" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.55)" }}>Newsletter</span>
                <div
                  className="mt-3 font-serif text-3xl italic leading-tight text-white sm:text-4xl"
                  style={{ textShadow: "0 3px 18px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.5)" }}
                >
                  "Viajar é ampliar
                  <br />
                  a si mesmo."
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal variant="fade-left" className="flex items-center bg-secondary px-6 py-16 sm:px-14 md:py-20">
          <div className="mx-auto w-full max-w-md">
            <span className="eyebrow text-primary">Inscreva-se</span>
            <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
              Receba ofertas <em className="italic text-primary">exclusivas</em>.
            </h2>
            <div className="mt-6 h-[1px] w-12 bg-primary" />
            <p className="mt-6 text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              Seja o primeiro a saber sobre nossos roteiros, promoções e
              experiências de viagem cuidadosamente selecionadas para você.
            </p>

            {status === "success" ? (
              <div className="mt-10 border border-primary/30 bg-primary/10 p-6 text-center">
                <div className="font-serif text-xl italic text-foreground">
                  Inscrição realizada com sucesso!
                </div>
                <p className="mt-2 text-sm font-light text-muted-foreground">
                  Em breve você receberá novidades exclusivas da Glück Brasil Tours.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-10 space-y-5" noValidate>
                <div>
                  <label htmlFor="nl-nome" className="eyebrow block text-[10px] text-muted-foreground">Nome</label>
                  <input
                    id="nl-nome"
                    name="nome"
                    type="text"
                    required
                    value={form.nome}
                    onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                    placeholder="Como devemos te chamar?"
                    className="mt-2 h-12 w-full border-0 border-b border-foreground/20 bg-transparent px-0 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-0"
                  />
                </div>
                <div>
                  <label htmlFor="nl-email" className="eyebrow block text-[10px] text-muted-foreground">E-mail</label>
                  <input
                    id="nl-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="seu@email.com"
                    className="mt-2 h-12 w-full border-0 border-b border-foreground/20 bg-transparent px-0 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-0"
                  />
                </div>
                <div>
                  <label htmlFor="nl-tel" className="eyebrow block text-[10px] text-muted-foreground">Telefone</label>
                  <input
                    id="nl-tel"
                    name="telefone"
                    type="tel"
                    required
                    value={form.telefone}
                    onChange={(e) => setForm((f) => ({ ...f, telefone: e.target.value }))}
                    placeholder="(00) 00000-0000"
                    className="mt-2 h-12 w-full border-0 border-b border-foreground/20 bg-transparent px-0 text-sm placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-0"
                  />
                </div>
                <label className="flex items-start gap-3 pt-3 text-sm font-light text-muted-foreground">
                  <input
                    type="checkbox"
                    required
                    checked={form.aceite}
                    onChange={(e) => setForm((f) => ({ ...f, aceite: e.target.checked }))}
                    className="mt-1 h-4 w-4 accent-[#C9A96A]"
                  />
                  Aceito receber promoções e novidades por e-mail.
                </label>
                {status === "error" && errorMsg && (
                  <p className="text-sm font-light text-red-600">{errorMsg}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold mt-4 w-full disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Send className="h-3.5 w-3.5" />
                  {status === "loading" ? "Enviando..." : "Inscrever-se"}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============ FOOTER ============ */
function Footer() {
  return (
    <footer id="contato" className="bg-brown text-brown-foreground">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:py-28">
        <div className="grid items-start gap-16 md:grid-cols-2">
          <div>
            <Reveal variant="fade-right">
              <Logo light size="large" />
            </Reveal>
            <Reveal variant="blur-in" delay={120}>
              <h2 className="mt-10 font-serif text-4xl font-normal leading-[1.1] tracking-tight text-white sm:text-5xl">
                Vamos planejar sua
                <br />
                <em className="italic text-primary">próxima viagem?</em>
              </h2>
            </Reveal>
            <Reveal variant="blur-in" delay={220}>
              <p className="mt-7 max-w-lg text-base font-light leading-snug text-white/80">
                Deixe que nós da Glück Brasil Tours cuidemos de tudo. Desenhamos
                sua viagem com o padrão de excelência que você merece, com o
                melhor custo benefício.
              </p>
            </Reveal>
            <Reveal variant="fade-up" delay={320}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="fade-left" delay={200}>
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <div className="eyebrow text-primary">Contato</div>
                <div className="mt-6 h-[1px] w-8 bg-primary/60" />
                <ul className="mt-6 space-y-4 text-sm font-light text-white/85">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a href={PHONE_TEL} className="transition-colors hover:text-primary">
                      +55 (31) 9 9990-7861
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a href={EMAIL_MAILTO} className="transition-colors hover:text-primary">
                      info@gluckbrasil.com
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a
                      href={IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                    >
                      @gluckbrasiltours
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                    >
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="eyebrow text-primary">Atendimento</div>
                <div className="mt-6 h-[1px] w-8 bg-primary/60" />
                <ul className="mt-6 space-y-4 text-sm font-light text-white/85">
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>
                      Segunda a sexta · 09h às 18h
                      <br />
                      Sábado · 09h às 13h
                      <br />
                      Também sob agendamento.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>Atendemos todo o Brasil e Exterior.</span>
                  </li>
                </ul>
              </div>
              <div className="sm:col-span-2">
                <div className="eyebrow text-primary">Administrativo</div>
                <div className="mt-6 h-[1px] w-8 bg-primary/60" />
                <div className="mt-6 flex items-start gap-3 text-sm font-light text-white/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    Rua Rio Grande do Norte, 1435, Sala 708 — CEP 30130-138
                    <br />
                    Savassi, Belo Horizonte / MG
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variant="fade-up" delay={120}>
          <div className="mt-20 border-t border-white/10 pt-10">
            <div className="eyebrow text-center text-[10px] text-white/50">
              Agência Credenciada
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
              <img
                src={certCadastur.url}
                alt="Cadastur — Fazendo o turismo legal"
                className="h-9 w-auto object-contain opacity-85 transition-opacity duration-300 hover:opacity-100 sm:h-10"
                loading="lazy"
              />
              <img
                src={certBrasil.url}
                alt="Marca Brasil"
                className="h-10 w-auto object-contain opacity-85 transition-opacity duration-300 hover:opacity-100 sm:h-11"
                loading="lazy"
              />
              <img
                src={certEmbratur.url}
                alt="Embratur — Instituto Brasileiro de Turismo"
                className="h-6 w-auto object-contain opacity-85 transition-opacity duration-300 hover:opacity-100 sm:h-7"
                loading="lazy"
              />
              <img
                src={certAbav.url}
                alt="ABAV — Associação Brasileira de Agências de Viagens"
                className="h-9 w-auto object-contain opacity-85 transition-opacity duration-300 hover:opacity-100 sm:h-10"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-3 border-t border-white/10 pt-8 text-center text-[11px] font-light text-white/55 sm:grid-cols-3">
          <div className="sm:text-left">© {new Date().getFullYear()} Glück Brasil Tours.</div>
          <div className="eyebrow text-[10px] text-white/60">CNPJ 44.185.946/0001-45</div>
          <div className="eyebrow text-[10px] text-white/55 sm:text-right">Desde 2018</div>
        </div>
      </div>
    </footer>
  );
}
