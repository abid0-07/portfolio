import FramerWrapper from "@/components/animation/FramerWrapper";
import Heading from "@/components/Heading";
import ProjectCards from "@/components/ProjectsCard";
import { Badge } from "@/components/ui/badge";
import {FolderGit2 } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

const projectsPage = () => {
  return (
    // PROJECT PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden px-4 max-sm:px-2">
      <Badge variant="secondary" className="gap-1.5 py-1 max-sm:text-xs">
        <FolderGit2 className="h-4 w-4 max-sm:h-3 max-sm:w-3" />
        Projects
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>My Projects</Heading>
        <FramerWrapper y={0} x={24}>
          <p className=" font-inter text-lg w-full text-primary max-sm:text-base">
            Hands-on security labs where I build, attack and defend realistic
            environments: writing detection rules, emulating adversaries,
            investigating incidents and assessing vulnerabilities. Earlier
            software and data projects follow.
          </p>
        </FramerWrapper>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {portfolioConfig.projects.map((val, indx) => {
          return <ProjectCards key={indx} value={val} num={indx} />;
        })}
      </div>
    </div>
  );
};

export default projectsPage;
