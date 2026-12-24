import { Button } from "@mantine/core";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type Action = {
  label: string;
  /** A route ("/projects"), a mailto: address or an external URL. */
  href: string;
  /** Filled button. Use at most one per section; the rest are text links. */
  primary?: boolean;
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

function PrimaryAction({ label, href }: Action) {
  if (href.startsWith("/")) {
    return (
      <Button component={Link} to={href} className="jw-button">
        {label}
      </Button>
    );
  }
  return (
    <Button
      component="a"
      href={href}
      className="jw-button"
      {...(href.startsWith("mailto:") ? {} : external)}
    >
      {label}
    </Button>
  );
}

export default function Actions({ actions }: { actions: Action[] }) {
  return (
    <div className="jw-actions">
      {actions.map((action) =>
        action.primary ? (
          <PrimaryAction key={action.label} {...action} />
        ) : (
          <SmartLink key={action.label} href={action.href}>
            {action.label}
          </SmartLink>
        ),
      )}
    </div>
  );
}
