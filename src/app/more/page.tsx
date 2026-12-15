import Heading from "@/components/Heading";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, PackagePlus } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";

const morePage = () => {
  return (
    // ABOUT PAGE
    <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden px-4 max-sm:px-2">
      <Badge variant="secondary" className="gap-1.5 py-1 max-sm:text-xs">
        <PackagePlus className="h-4 w-4 max-sm:h-3 max-sm:w-3" />
        More
      </Badge>
      <div className="flex flex-col gap-3">
        <Heading>More</Heading>
      </div>
      <div className="grid h-auto w-full grid-cols-1 gap-4 p-2 max-sm:p-1 md:grid-cols-2 xl:grid-cols-3">
        {portfolioConfig.moreLinks.map((value, indx) => {
          return (
            <FramerWrapper
              key={indx}
              className="h-full w-full"
              y={0}
              scale={0.8}
              delay={indx / 4}
              duration={0.15}
            >
              <Card className="flex h-full w-full flex-col max-sm:text-sm">
                <CardHeader className="max-sm:pb-4">
                  <CardTitle className="max-sm:text-base">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow max-sm:py-2">
                  <p className="text-base font-inter max-sm:text-sm">
                    {value.description}
                  </p>
                </CardContent>
                <CardFooter className="max-sm:pt-2">
                  <Link
                    href={value.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "w-full gap-3 max-sm:text-sm max-sm:py-2 max-sm:gap-2"
                    )}
                  >
                    {" "}
                    <ExternalLink className="max-sm:h-3 max-sm:w-3" />
                    Visit here
                  </Link>
                </CardFooter>
              </Card>
            </FramerWrapper>
          );
        })}
      </div>
    </div>
  );
};

export default morePage;
