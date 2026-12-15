// Disable turbopack on Linux before any SWC loading happens
if (process.platform === 'linux') {
  process.env.TURBOPACK = '0';
  process.env.NEXT_DISABLE_SWC_WASM = '1';
}

// Site config embedded to avoid TypeScript compilation dependency
const site = {
  companyName: "Kings Rebar",
  legalName: "Kings Rebar Private Limited",
  siteTitle: "Kings Rebar",
  siteDescription: "Kings Rebar provides rebar detailing and estimation support for construction projects, including reinforcement shop drawings and quantity take-offs.",
  language: "en-IN",
  assets: {
    logo: {
      src: "/images/logo.png",
      alt: "Kings Rebar",
      width: 578,
      height: 342,
    },
    mark: {
      src: "/images/mark.png",
      alt: "",
      width: 390,
      height: 390,
    },
    socialImage: {
      src: "/opengraph-image",
      alt: "Kings Rebar, rebar detailing and estimation",
      width: 1200,
      height: 630,
    },
  },
  contact: {
    email: "info@kingsrebar.com",
    phone: "+91 4562690053",
    address: {
      line1: "Door No 14/50B, First Floor",
      line2: "Near Canara Bank, Thevaram Road",
      city: "Thenkasi",
      state: "Tamil Nadu",
      pincode: "627811",
      country: "India",
    },
    hours: ["Monday to Friday, 10:00 AM to 9:00 PM", "Saturday and Sunday, closed"],
    website: "https://www.kingsrebar.com",
    map: null,
  },
  social: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/kings-rebar-private-limited/posts/?feedView=all",
    },
  ],
  analytics: null,
  enquiry: {
    topics: ["Project enquiry", "Careers", "Other"],
    privacyNotice: "Your enquiry is sent by email to info@kingsrebar.com so the Kings Rebar team can reply. The details are used only to reply to this enquiry. To ask for them to be deleted, email info@kingsrebar.com.",
    successHeading: "Thank you, your enquiry has been received",
    successMessage: "The team will review your enquiry and follow up if it can assist.",
    failureMessage: "Something went wrong. Your details are still in the form, so you can try again.",
  },
};

const isProduction = process.env.NODE_ENV === "production";

function analyticsOrigin() {
  if (!site.analytics) return null;
  try {
    return new URL(site.analytics.scriptSrc).origin;
  } catch {
    return null;
  }
}

function contentSecurityPolicy() {
  const analytics = analyticsOrigin();
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${analytics ? ` ${analytics}` : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${analytics ? ` ${analytics}` : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(process.env.E2E_MODE ? [] : ["upgrade-insecure-requests"]),
  ];
  return directives.join("; ");
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  ...(isProduction ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy() }] : []),
];

const nextConfig = {
  // Dev tooling / Playwright hit 127.0.0.1 while `next dev` binds as localhost.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/products", destination: "/services", permanent: true },
      { source: "/quality-responsibility", destination: "/careers", permanent: true },
      { source: "/quality-and-responsibility", destination: "/careers", permanent: true },
    ];
  },
  // Use webpack instead of turbopack on Linux where native SWC bindings aren't available
  ...(process.platform === 'linux' ? {
    experimental: {
      // Disable SWC entirely - Next.js 16 uses rust compiler
      useWasmBinary: false,
    },
  } : {}),
};

module.exports = nextConfig;
