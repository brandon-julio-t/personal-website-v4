"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import Link from "next/link";

export default function Hero() {
  return (
    <header className="flex flex-col gap-4">
      <BlurFade inView>
        <TypographyH3 asChild>
          <h1>
            <Link href="/market/crypto">₿</Link>randon Julio Thenaro
          </h1>
        </TypographyH3>
      </BlurFade>

      <BlurFade delay={0.1} inView>
        <section className="flex flex-col gap-1">
          {[
            <>
              Building AI agents and the platforms that run them in production.
            </>,
            <>
              Contributing to open source, including OpenClaw, Effect, and T3
              Code.
            </>,
            <>
              Writing case studies of my{" "}
              <Button
                variant="link"
                className="h-fit p-0 text-base underline"
                asChild
              >
                <Link href="/work">work</Link>
              </Button>
              .
            </>,
            <>
              Tinkering with{" "}
              <Button
                variant="link"
                className="h-fit p-0 text-base underline"
                asChild
              >
                <Link href="/components">components</Link>
              </Button>{" "}
              in spare time.
            </>,
            <>
              <span className="italic">Pragmatic</span> Technical Lead at{" "}
              <Button
                variant="link"
                className="h-fit p-0 text-base underline"
                asChild
              >
                <Link target="_blank" href="https://farmio.io">
                  Farmio
                </Link>
              </Button>
              .
            </>,
          ].map((item, index) => (
            <TypographyP key={index}>{item}</TypographyP>
          ))}
        </section>
      </BlurFade>
    </header>
  );
}
