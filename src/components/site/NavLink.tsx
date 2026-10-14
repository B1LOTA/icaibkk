import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

// Link for config-driven paths (strings from the nav config).
export function NavLink({ to, search, ...props }: Omit<ComponentProps<typeof Link>, "to" | "search"> & { to: string; search?: Record<string, string> | undefined }) {
  return <Link to={to as "/"} search={search as never} {...props} />;
}
