import Contacts from "@/components/common/contacts";
import { NavigationHeader } from "@/components/common/navigation-header";

export default function WorkLayout({ children }: LayoutProps<"/work">) {
  return (
    <div className="container my-6 flex max-w-2xl flex-col gap-12 has-data-wide:max-w-5xl md:my-8 lg:my-16 xl:my-24">
      <div className="flex flex-col gap-4">
        <NavigationHeader indexHref="/work" />
        {children}
      </div>

      <Contacts />
    </div>
  );
}
