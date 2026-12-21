export const MAIN_NAV = [
  { href: "/", label: "Overview" },
  { href: "/features", label: "Features" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/privacy-security", label: "Privacy & Security" },
  { href: "/support", label: "Support" }
] as const;

export const FOOTER_NAV = [
  {
    title: "Product",
    links: [
      { href: "/", label: "Overview" },
      { href: "/features", label: "Features" },
      { href: "/android", label: "Android" },
      { href: "/ios", label: "iOS" },
      { href: "/web-app", label: "Web app" }
    ]
  },
  {
    title: "Resources",
    links: [
      { href: "/support", label: "Support" },
      { href: "/faq", label: "FAQ" },
      { href: "/technology", label: "Technology" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" }
    ]
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/privacy-security", label: "Privacy & Security" },
      { href: "/data-deletion", label: "Data deletion" },
      { href: "/cookies", label: "Cookies" }
    ]
  }
] as const;
