"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export const NavigationHeader = ({ indexHref }: { indexHref: string }) => {
  const pathname = usePathname();
  const router = useRouter();

  const isIndex = pathname === indexHref;

  const href = isIndex ? "/" : indexHref;

  return (
    <nav>
      <Button variant="ghost" className="-mx-4" asChild>
        <Link
          href={href}
          onNavigate={(event) => {
            // Going back restores the scroll position. A new visit would not.
            if (previousPathname() === href) {
              event.preventDefault();
              router.back();
            }
          }}
        >
          <ChevronLeftIcon /> Back
        </Link>
      </Button>
    </nav>
  );
};

/** Undefined when the reader came from elsewhere or the browser can't say. */
function previousPathname() {
  const { navigation } = window;
  const index = navigation?.currentEntry?.index;
  const url = index ? navigation.entries()[index - 1]?.url : undefined;

  return url ? new URL(url).pathname : undefined;
}
