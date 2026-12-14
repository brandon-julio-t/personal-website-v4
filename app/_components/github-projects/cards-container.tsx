"use client";

import Skeleton from "@/components/common/skeleton";
import { TypographyMuted } from "@/components/ui/typography";
import IRepository from "@/interfaces/repository";
import { FunctionComponent } from "react";
import RepositoryCard from "./repository-card";

const CardsContainer: FunctionComponent<{
  title: string;
  repositories: IRepository[];
  isLoading: boolean;
}> = ({ title, repositories, isLoading }) => {
  return (
    <div>
      <TypographyMuted className="text-center text-base" asChild>
        <h3>{title}</h3>
      </TypographyMuted>

      <div className="mt-4 columns-1 md:columns-2">
        {isLoading
          ? Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton
                key={idx}
                className="mx-auto mb-4 h-48 w-full break-inside-avoid"
              />
            ))
          : repositories.map((repository, idx) => (
              <div key={idx} className="mb-4 break-inside-avoid">
                <RepositoryCard repository={repository} />
              </div>
            ))}
      </div>
    </div>
  );
};

export default CardsContainer;
