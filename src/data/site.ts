/**
 * Editable site content.
 * Public projects link out. Private builds stay on the page with no repository
 * link. Gear specs are the ones already on the site. The homelab
 * section must stay free of addresses, hostnames, and other private details.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  meta: string;
  summary: string;
  tags: string[];
  href: string;
  linkLabel: string;
};

export type Spec = {
  label: string;
  value: string;
};

export type GearItem = {
  name: string;
  summary: string;
  specs: Spec[];
};

export type StackItem = {
  name: string;
  detail: string;
};

export type Service = StackItem & {
  group: string;
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};

export const site = {
  name: "Erod",
  location: "Canada",
  url: "https://erod.dev",
  description: "Erod. Dev, homelab, gamer.",
  imageAlt: "Erod. Dev, homelab, gamer.",

  hero: {
    kicker: "Canada",
    tagline: "Dev, homelab, gamer.",
  },

  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Gaming", href: "#gaming" },
    { label: "Gear", href: "#gear" },
    { label: "Homelab", href: "#homelab" },
    { label: "Now", href: "/now/" },
    { label: "Notes", href: "/notes/" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  projects: {
    heading: "Projects",
    index: "01",
    lede: "Public software, private builds, and two workshop items from the Steam profile.",
    items: [
      {
        title: "Lark",
        meta: "3.0.6",
        summary:
          "A native desktop Discord client, built with Tauri. It aims for Discord parity, with Game Mode, clips, Go Live, a voice HUD, plugins, and themes. The latest published release is 3.0.6, for Windows and macOS. MIT.",
        tags: ["Tauri", "TypeScript", "Rust"],
        href: "https://github.com/ItsErod/lark",
        linkLabel: "GitHub",
      },
      {
        title: "Forever Presence",
        meta: "1.6.0",
        summary:
          "A World of Warcraft Forever addon and a Windows tray companion. While you play, Discord can show your character, zone, and session stats. The addon does not read game memory. It paints a small strip of coloured squares, and the companion reads that strip.",
        tags: ["Lua", "Python"],
        href: "",
        linkLabel: "Private",
      },
      {
        title: "Steam client wrapper",
        meta: "Private",
        summary: "A custom wrapper app around the Steam client.",
        tags: [],
        href: "",
        linkLabel: "",
      },
      {
        title: "Discord bot custom status",
        meta: "Private",
        summary: "A Discord bot that sets rich custom statuses.",
        tags: [],
        href: "",
        linkLabel: "",
      },
      {
        title: "Deadlock respawn-tab mod",
        meta: "Private",
        summary: "A mod that shows respawn timers on the Tab scoreboard in Deadlock.",
        tags: [],
        href: "",
        linkLabel: "",
      },
      {
        title: "Secure print release tool",
        meta: "1.2.15",
        summary:
          "A secure print release tool. One command on macOS, and one command in an elevated PowerShell window on Windows.",
        tags: ["Shell", "PowerShell"],
        href: "https://github.com/ItsErod/canon-secure-print",
        linkLabel: "GitHub",
      },
      {
        title: "AWP 1v1 to 5v5",
        meta: "Counter-Strike 2",
        summary:
          "A Steam Workshop map. The item description says it was my first map, and asks what people want added.",
        tags: ["Steam Workshop", "Map"],
        href: "https://steamcommunity.com/sharedfiles/filedetails/?id=1545168136",
        linkLabel: "Steam",
      },
      {
        title: "R6S Snow Glaz",
        meta: "Wallpaper Engine",
        summary: "A Wallpaper Engine item described as Glaz during snow combat.",
        tags: ["Steam Workshop", "Wallpaper"],
        href: "https://steamcommunity.com/sharedfiles/filedetails/?id=1403886346",
        linkLabel: "Steam",
      },
    ] satisfies Project[],
  },

  gaming: {
    heading: "Gaming",
    index: "02",
    lede: "World of Warcraft Forever, Call of Duty, Battlefield 6, and Overwatch.",
    youtube: {
      title: "YouTube",
      summary: "Funny gaming moments.",
      /** Replace with the channel URL. Leave blank until then. */
      href: "",
      linkLabel: "Channel",
    },
  },

  gear: {
    heading: "Gear",
    index: "03",
    lede: "A MacBook Pro, and a Windows PC for games.",
    items: [
      {
        name: "MacBook Pro",
        summary: "The laptop I use day to day.",
        specs: [{ label: "Chip", value: "M1 Pro" }],
      },
      {
        name: "Gaming PC",
        summary: "Windows 11 desktop. Steam lists 336 games on this setup.",
        specs: [
          { label: "Processor", value: "AMD Ryzen 7 5800X3D @ 4.8 GHz" },
          { label: "Memory", value: "4×16 GB @ 3200 MHz" },
          { label: "Graphics", value: "Zotac GeForce RTX 5080" },
          { label: "Motherboard", value: "ASRock B450M Steel Legend" },
          { label: "Storage", value: "5 TB" },
          { label: "Power", value: "Corsair RM850x SHIFT" },
          { label: "Case", value: "Fractal Meshify 2 Black" },
          { label: "System", value: "Windows 11" },
        ],
      },
      {
        name: "Peripherals",
        summary: "The desk around the gaming PC.",
        specs: [
          {
            label: "Monitor 1",
            value: "LG UltraGear OLED, 3840×2160 @ 240 Hz or 1920×1080 @ 480 Hz",
          },
          { label: "Monitor 2", value: "Samsung G7, 3840×2160 @ 144 Hz" },
          { label: "Keyboard", value: "Keychron Q1 HE 8K" },
          { label: "Mouse", value: "Pulsar X2H Mini, Acid Rewind Limited" },
          { label: "Headphones", value: "Sennheiser HD 560S" },
          { label: "Mic", value: "Blue Yeti Pro" },
        ],
      },
    ] satisfies GearItem[],
  },

  homelab: {
    heading: "Homelab",
    index: "04",
    lede: "A TrueNAS SCALE server at home runs the apps in Docker. Tailscale is how I reach it on my own devices. A Cloudflare Tunnel publishes the services that should be available beyond that.",
    access: [
      {
        name: "Tailscale",
        detail: "Private access from my own devices.",
      },
      {
        name: "Cloudflare Tunnel",
        detail: "A public path for the services that should be reachable.",
      },
    ] satisfies StackItem[],
    host: [
      { name: "TrueNAS SCALE", detail: "The server." },
      { name: "Docker", detail: "Where the apps run." },
    ] satisfies StackItem[],
    services: [
      { group: "Media", name: "Plex", detail: "Media playback." },
      { group: "Media", name: "Jellyfin", detail: "Media playback." },
      { group: "Media", name: "Tautulli", detail: "Stats for Plex." },
      { group: "Library", name: "Sonarr", detail: "TV library." },
      { group: "Library", name: "Radarr", detail: "Movie library." },
      {
        group: "Library",
        name: "Prowlarr",
        detail: "Indexers for Sonarr and Radarr.",
      },
      { group: "Photos", name: "Immich", detail: "Photo library." },
      { group: "Monitoring", name: "Beszel", detail: "Server monitoring." },
    ] satisfies Service[],
  },

  notes: {
    heading: "Notes",
    index: "05",
    lede: "Short posts, written in markdown.",
  },

  contact: {
    heading: "Contact",
    index: "06",
    lede: "GitHub, X, and Steam.",
    socials: [
      {
        label: "GitHub",
        handle: "ItsErod",
        href: "https://github.com/ItsErod",
      },
      {
        label: "X",
        handle: "@ErodFPS",
        href: "https://x.com/ErodFPS",
      },
      {
        label: "Steam",
        handle: "Erod",
        href: "https://steamcommunity.com/id/thebigrod/",
      },
    ] satisfies SocialLink[],
  },
};
