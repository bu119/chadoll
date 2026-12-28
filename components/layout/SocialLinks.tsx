import { SocialIcon } from "@/components/ui/SocialIcon";
import { getSocialLinks } from "@/lib/site";

export function SocialLinks() {
  const links = getSocialLinks();
  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-5">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`차돌이 ${link.label} (새 탭에서 열림)`}
            className="inline-flex min-h-12 items-center gap-2 font-semibold hover:underline-moss"
          >
            <SocialIcon kind={link.kind} className="size-5" />
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
