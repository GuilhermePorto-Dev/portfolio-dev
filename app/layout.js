import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { contact, profile, seo, siteUrl } from "@/data/site";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: `%s · ${profile.name}`,
  },
  description: seo.description,
  applicationName: `${profile.name} — Portfólio`,
  authors: [{ name: profile.name, url: contact.github }],
  creator: profile.name,
  keywords: [
    profile.name,
    "portfólio",
    "desenvolvedor",
    "estágio",
    "Análise e Desenvolvimento de Sistemas",
    "Next.js",
    "React",
    "JavaScript",
    "Supabase",
    "Inteligência Artificial",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: `${profile.name} — Portfólio`,
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0b0c0f",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${contact.email}`,
  sameAs: [contact.github, contact.linkedin].filter(Boolean),
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.institution,
  },
  knowsAbout: ["JavaScript", "Python", "SQL", "React", "Next.js", "Tailwind CSS", "Supabase", "APIs REST", "Inteligência Artificial"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
