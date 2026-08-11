import { images, services, socialLinks } from "./siteData";
const siteUrl = "https://www.ujjawalengineering.in";
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${siteUrl}/#organization`,
      name: "Ujjawal Engineering",
      description:
        "Pune-based precision engineering, CNC machining and industrial fabrication company serving manufacturers across India.",
      url: siteUrl,
      logo: `${siteUrl}/brand-mark.svg`,
      telephone: "+91 20 2712 4580",
      email: "hello@ujjawalengineering.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: "MIDC Bhosari",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        postalCode: "411026",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 18.6298, longitude: 73.8478 },
      openingHours: "Mo-Fr 09:00-18:00",
      areaServed: { "@type": "Country", name: "India" },
      sameAs: [socialLinks.linkedin, socialLinks.instagram, socialLinks.facebook],
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#services`,
      serviceType: "Precision engineering and industrial fabrication",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country", name: "India" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Engineering services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Ujjawal Engineering",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};
export const seoImage = images.hero;
