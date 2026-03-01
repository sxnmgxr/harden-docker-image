"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Navlink = forwardRef(
  ({ className, activeClassName, to, href, end, ...props }, ref) => {
    const pathname = usePathname();

    const destination = to || href || "";

    const isActive =
      pathname === destination ||
      (!end && destination !== "/signin" && pathname?.startsWith(destination));

    return (
      <Link
        ref={ref}
        href={destination}
        className={cn(className, isActive && activeClassName)}
        {...props}
      />
    );
  }
);

Navlink.displayName = "Navlink";

export { Navlink };
