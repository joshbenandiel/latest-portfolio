import { ART } from "@/constants/routes";

/** Color of the panel behind a project's artwork. Matches the --clay tokens. */
export enum Panel {
  Violet = "violet",
  Blue = "blue",
  Teal = "teal",
}

export type Project = {
  slug: string;
  /** The kind of product, not the client's name. */
  title: string;
  summary: string;
  role: string;
  platforms: string;
  /** What you built, one short item per line. */
  built: string[];
  /** Each tool, and what it was used for. */
  stack: { name: string; use: string }[];
  /** Image path, and what it shows. Drawn in docs/art/covers.html. */
  cover: string;
  coverAlt: string;
  panel: Panel;
};

export const projects: Project[] = [
  {
    slug: "online-store",
    title: "Online drinks store",
    summary: "A store on web, iOS and Android where people browse shops and brands, order and pay.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS and Android",
    built: [
      "The public site: stores, brands, product search, pre-orders and checkout.",
      "The mobile app: cart, checkout, order history, vouchers, QR payment, ratings and referrals.",
      "Admin and store portals for orders, products, promos and payouts.",
      "In-app chat, push notifications, and links that open a store or product in the app.",
    ],
    stack: [
      { name: "Next.js", use: "Public site, admin portal and store portal" },
      { name: "React Native", use: "One app for iOS and Android, built with Expo" },
      { name: "TypeScript", use: "All of the code, web and mobile" },
      { name: "Redux Toolkit", use: "App state" },
      { name: "TanStack Query", use: "Loading and caching API data" },
      { name: "Tailwind CSS", use: "Web layouts, and NativeWind for the app" },
      { name: "Firebase", use: "Sign-in and real-time chat" },
      { name: "AG Grid", use: "Large tables in the portals" },
    ],
    cover: ART.store,
    coverAlt: "Illustration of a drinks store on a website, with a shopping cart on a phone",
    panel: Panel.Violet,
  },
  {
    slug: "live-social-app",
    title: "Live social app",
    summary: "A social platform where people join live voice and video rooms, message each other and buy in-app items.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS, Android and Telegram",
    built: [
      "Live voice and video rooms with co-hosts, gifts and lobby settings.",
      "The web app: home feed, lobbies, profiles, store, inventory, guilds, referrals and quests.",
      "The mobile app: voice rooms, chat, profiles and in-app purchases.",
      "Checkout with cards, PayPal and crypto wallets, plus a Telegram mini app.",
      "Direct messages with threads, emoji and voice notes.",
    ],
    stack: [
      { name: "Next.js", use: "Web app" },
      { name: "React Native", use: "One app for iOS and Android" },
      { name: "TypeScript", use: "All of the code, web and mobile" },
      { name: "Agora", use: "Live voice and video" },
      { name: "Firebase", use: "Sign-in, real-time messages and push notifications" },
      { name: "Redux Toolkit", use: "App state" },
      { name: "TanStack Query", use: "Loading and caching API data" },
      { name: "Stripe", use: "Checkout, alongside PayPal and crypto wallets" },
      { name: "Vitest", use: "Tests for key flows" },
    ],
    cover: ART.social,
    coverAlt: "Illustration of a live video room on a website, with a voice room on a phone",
    panel: Panel.Blue,
  },
  {
    slug: "betting-games",
    title: "Betting games",
    summary: "Three betting games that run inside partner casino sites: a race game, a tennis game and live horse racing.",
    role: "Frontend engineer, Sovrun",
    platforms: "Web, on phones and desktops",
    built: [
      "RNG Race: choosing a race, the bet slip, race videos, and win and loss animations.",
      "Interactive Tennis: a story-driven game where players predict what happens next, with odds boosts and payouts.",
      "Live Horse Racing: a race lobby, countdowns that follow the server’s clock, live odds and the race stream.",
      "Support for 24 languages and regions, and a demo mode for sales and testing.",
      "Marketing websites, alongside the games.",
    ],
    stack: [
      { name: "Next.js", use: "The games, and an API layer that keeps credentials private" },
      { name: "TypeScript", use: "All of the code, with an API client generated from OpenAPI" },
      { name: "Server-Sent Events", use: "Live odds in horse racing, with polling as the fallback" },
      { name: "Zustand", use: "App state in horse racing" },
      { name: "TanStack Query", use: "Loading and caching API data" },
      { name: "Tailwind CSS", use: "Layouts for phones and desktops" },
      { name: "Vitest", use: "Unit tests" },
    ],
    cover: ART.games,
    coverAlt: "Illustration of a live horse race on a website, with a tennis prediction game on a phone",
    panel: Panel.Teal,
  },
  {
    slug: "property-listings",
    title: "Property listings",
    summary: "A website and mobile app where people search for properties, send inquiries and chat with the team.",
    role: "Frontend and mobile developer",
    platforms: "Web, iOS and Android",
    built: [
      "The public website: listings with filters, property details and inquiries.",
      "The mobile app: search, inquiries, and dashboards for clients, referral partners and brokers.",
      "The admin portal: chat with unread counts, a description editor, photo ordering and listing previews.",
      "Broker tools: shareable listings, QR codes to download the app, and brochures.",
      "Push notifications, and links that open a listing in the app.",
    ],
    stack: [
      { name: "Next.js", use: "Public website and admin portal" },
      { name: "React Native", use: "One app for iOS and Android, built with Expo" },
      { name: "TypeScript", use: "All of the code, web and mobile" },
      { name: "Redux Toolkit", use: "App state" },
      { name: "TanStack Query", use: "Loading and caching API data" },
      { name: "React Hook Form", use: "Forms, with Zod to check what people enter" },
      { name: "Tailwind CSS", use: "Web layouts, with Radix UI" },
      { name: "Firebase", use: "Sign-in, real-time chat and usage tracking" },
      { name: "TipTap", use: "The editor for property descriptions" },
    ],
    cover: ART.property,
    coverAlt: "Illustration of property listings and a map on a website, with one home on a phone",
    panel: Panel.Violet,
  },
];
