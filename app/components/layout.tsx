import { NavigationHeader } from "@/components/common/navigation-header";
import React from "react";

const ComponentsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="container my-6 flex flex-col gap-2 md:my-8 lg:my-16 xl:my-24">
      <div className="container max-w-2xl">
        <NavigationHeader indexHref="/components" />
      </div>

      <main>{children}</main>
    </section>
  );
};

export default ComponentsLayout;
