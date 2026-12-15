export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Tour Packages",
    href: "/packages",
    children: [
      { label: "All Packages", href: "/packages" },
      { label: "Himachal Pradesh", href: "/packages?destination=himachal-pradesh" },
      { label: "Uttarakhand", href: "/packages?destination=uttarakhand" },
      { label: "Kashmir", href: "/packages?destination=kashmir" },
      { label: "Rajasthan", href: "/packages?destination=rajasthan" },
      { label: "Delhi", href: "/packages?destination=delhi" },
      { label: "Agra", href: "/packages?destination=agra" },
      { label: "Jaipur", href: "/packages?destination=jaipur" },
      { label: "Mathura-Vrindavan", href: "/packages?destination=mathura-vrindavan" },
      { label: "Solo Travel", href: "/solo-travel" },
    ],
  },
  { label: "Delhi Local Tours", href: "/delhi-local-tours" },
  { label: "Services", href: "/services" },
  { label: "Destinations", href: "/destinations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
