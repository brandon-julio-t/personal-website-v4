import { NavigationHeader } from "@/components/common/navigation-header";
import React from "react";

const ComponentsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="container mt-6 mb-12 flex flex-col gap-2 md:mt-8 lg:mt-16 xl:mt-24">
      <div className="container max-w-2xl">
        <NavigationHeader indexHref="/components" />
      </div>

      <main>{children}</main>
    </section>
  );
};

export default ComponentsLayout;
