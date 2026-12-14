"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const NavigationHeader = ({ indexHref }: { indexHref: string }) => {
  const pathname = usePathname();

  const isIndex = pathname === indexHref;

  const href = isIndex ? "/" : indexHref;

  return (
    <nav>
      <Button variant="ghost" className="-mx-4" asChild>
        <Link href={href}>
          <ChevronLeftIcon /> Back
        </Link>
      </Button>
    </nav>
  );
};
