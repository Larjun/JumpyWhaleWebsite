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

function ButtonAction({ label, href }: Action) {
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

/** The first action is a button and any others are text links, on every page. */
export default function Actions({ actions }: { actions: Action[] }) {
  return (
    <div className="jw-actions">
      {actions.map((action, i) =>
        i === 0 ? (
          <ButtonAction key={action.label} {...action} />
        ) : (
          <SmartLink key={action.label} href={action.href}>
            {action.label}
          </SmartLink>
        ),
      )}
    </div>
  );
}
