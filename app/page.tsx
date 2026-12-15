import Contacts from "@/components/common/contacts";
import Certificate from "./_components/certificate";
import GithubProjects from "./_components/github-projects";
import Hero from "./_components/hero";
import OpenSource from "./_components/open-source";
import TechnologyStack from "./_components/technology-stack";
import WorkExperience from "./_components/work-experience";

export default function Home() {
  return (
    <main className="container mt-6 mb-12 flex max-w-2xl flex-col gap-12 md:mt-8 lg:mt-16 xl:mt-24">
      <Hero />
      <Contacts />
      <WorkExperience />
      <OpenSource />
      <GithubProjects />
      <TechnologyStack />
      <Certificate />
      <Contacts />
    </main>
  );
}
