import { Button } from "@mantine/core";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type Action = {
  label: string;
  /** A route ("/projects"), a mailto: address or an external URL. */
  href: string;
};

const external = { target: "_blank", rel: "noreferrer" };

/** Text link that picks the right element for a route, email or outside site. */
export function SmartLink({
  href,
  className = "jw-link",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      className={className}
      {...(href.startsWith("mailto:") ? {} : external)}
    >
      {children}
    </a>
  );
}

function ButtonAction({ label, href, outline }: Action & { outline: boolean }) {
  // Plain text, so the address can be selected and copied.
  if (href.startsWith("mailto:")) {
    return <SmartLink href={href}>{label}</SmartLink>;
  }
  const className = outline ? "jw-button jw-button--outline" : "jw-button";
  if (href.startsWith("/")) {
    return (
      <Button component={Link} to={href} className={className}>
        {label}
      </Button>
    );
  }
  return (
    <Button component="a" href={href} className={className} {...external}>
      {label}
    </Button>
  );
}

/**
 * The first action is a filled button and any others are outlined. `quiet`
 * outlines them all, for lists where a filled button on every item is too much.
 */
export default function Actions({
  actions,
  quiet = false,
}: {
  actions: Action[];
  quiet?: boolean;
}) {
  return (
    <div className="jw-actions">
      {actions.map((action, i) => (
        <ButtonAction key={action.label} {...action} outline={quiet || i > 0} />
      ))}
    </div>
  );
}
