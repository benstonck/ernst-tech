export type NavLink = { label: string; href: string; description: string };

export type NavGroup = {
  label: string;
  summary: string;
  overview: { label: string; href: string };
  links: NavLink[];
};

export const solutions: NavGroup = {
  label: "Solutions",
  summary: "Systems we design, build and support.",
  overview: { label: "All solutions", href: "/solutions" },
  links: [
    {
      label: "ERP Solutions",
      href: "/erp-solutions",
      description: "Planning, customisation, migration and rollout",
    },
    {
      label: "Web Development",
      href: "/web-development",
      description: "Websites, web applications, stores and mobile apps",
    },
    {
      label: "Healthcare Technology",
      href: "/healthcare-technology",
      description: "Billing and revenue software for providers",
    },
  ],
};

export const products: NavGroup = {
  label: "Products",
  summary: "Our own software, ready to see in a demo.",
  overview: { label: "All products", href: "/products" },
  links: [
    {
      label: "Ernix",
      href: "/products/ernix",
      description: "Healthcare claims, from authorisation to payment",
    },
    {
      label: "RemitIQ",
      href: "/products/remitiq",
      description: "Analytics for claims, denials and payments",
    },
    {
      label: "HR, Payroll & Finance",
      href: "/products/hr-payroll-finance",
      description: "Attendance, leave, payroll and VAT reports",
    },
  ],
};

export const company = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Digital Marketing", href: "/digital-marketing" },
  { label: "Contact", href: "/contact" },
];

/** Every indexable page, used by the sitemap. */
export const allPaths = [
  "/",
  "/about",
  "/solutions",
  ...solutions.links.map((l) => l.href),
  "/products",
  ...products.links.map((l) => l.href),
  "/digital-marketing",
  "/contact",
];
