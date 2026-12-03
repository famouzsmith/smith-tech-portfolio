import PlatformIcon from "@/components/ui/PlatformIcon";
import { site } from "@/data/site";

type SocialLinksProps = {
  className?: string;
};

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`.trim()}>
      {site.socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              social.handle
                ? `${social.name}: ${social.handle}`
                : social.name
            }
            title={social.name}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors hover:border-accent-strong hover:bg-accent-soft hover:text-accent-deep"
          >
            <PlatformIcon name={social.name} />
          </a>
        </li>
      ))}
    </ul>
  );
}
