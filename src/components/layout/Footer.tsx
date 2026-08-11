import { navItems, services, socialLinks } from "../../data/siteData";
import { Container } from "../ui/Container";
import { SocialIcon } from "../ui/SocialIcon";
export function Footer() {
  return (
    <footer className="bg-navy-dark text-blue-100">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-white">
            Ujjawal <span className="text-orange-light">Engineering</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-6">
            Precision engineering and fabrication solutions built for industries that cannot
            compromise.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={socialLinks.linkedin}
              aria-label="Ujjawal Engineering on LinkedIn"
              className="focus-ring rounded-full border border-white/20 p-2 hover:bg-white/10"
            >
              <SocialIcon network="linkedin" />
            </a>
            <a
              href={socialLinks.instagram}
              aria-label="Ujjawal Engineering on Instagram"
              className="focus-ring rounded-full border border-white/20 p-2 hover:bg-white/10"
            >
              <SocialIcon network="instagram" />
            </a>
            <a
              href={socialLinks.facebook}
              aria-label="Ujjawal Engineering on Facebook"
              className="focus-ring rounded-full border border-white/20 p-2 hover:bg-white/10"
            >
              <SocialIcon network="facebook" />
            </a>
          </div>
        </div>
        <div>
          <p className="font-bold text-white">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="focus-ring hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.title}>
                <a href="#services-detail" className="focus-ring hover:text-white">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div id="contact">
          <p className="font-bold text-white">Contact</p>
          <p className="mt-4 text-sm leading-7">
            MIDC Bhosari, Pune
            <br />
            Maharashtra 411026
          </p>
          <a href="tel:+912027124580" className="focus-ring mt-2 block text-sm hover:text-white">
            +91 20 2712 4580
          </a>
          <a
            href="mailto:hello@ujjawalengineering.in"
            className="focus-ring mt-1 block text-sm hover:text-white"
          >
            hello@ujjawalengineering.in
          </a>
          <p className="mt-4 text-xs">GSTIN: 27AAAFU1234A1ZK</p>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ujjawal Engineering. All rights reserved.</p>
          <p>Designed for dependable industry.</p>
        </Container>
      </div>
    </footer>
  );
}
