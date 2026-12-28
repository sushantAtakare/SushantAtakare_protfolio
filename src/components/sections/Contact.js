import { Mail, Phone } from "lucide-react";
import SpotlightText from "@/components/animations/SpotlightText";
import ButtonLink from "@/components/ui/ButtonLink";
import ExternalLink from "@/components/ui/ExternalLink";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile, socialLinks } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-20 lg:pt-36">
      <div className="shell relative pb-24 lg:pb-40">
        {/* The scroll path ends on the footer's top line. */}
        <span
          data-path-lane
          className="path-lane absolute inset-y-0 right-[calc(var(--gutter)/2)] hidden lg:block"
        />

        <SectionHeading id="contact-title">Contact</SectionHeading>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block max-w-full rounded-control font-display text-[clamp(1.375rem,6.1vw,5.25rem)] leading-tight font-medium tracking-[-0.045em] lg:mt-12"
        >
          <SpotlightText size={110}>{profile.email}</SpotlightText>
        </a>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-6">
          <ButtonLink href={`mailto:${profile.email}`}>
            <Mail aria-hidden="true" size={17} strokeWidth={2} />
            Send an Email
          </ButtonLink>
          <a
            href={profile.phone.href}
            className="link-underline inline-flex items-center gap-2 text-control"
          >
            <Phone aria-hidden="true" size={16} strokeWidth={1.75} />
            {profile.phone.label}
          </a>
          {socialLinks.map((link) => (
            <ExternalLink key={link.label} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  );
}
