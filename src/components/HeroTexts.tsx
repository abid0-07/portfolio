import TextRotator from "./TextRotator";
import { portfolioConfig } from "@/config/portfolio.config";

const HeroTexts = () => {
  // Get the name parts
  const nameParts = portfolioConfig.name.split(" ");
  const firstName = nameParts[0];
  const middleName = nameParts.length > 2 ? nameParts[1] : "";
  const lastName = nameParts.length > 2 ? nameParts[2] : nameParts[1];

  return (
    <>
      <h3 className="font-inter text-2xl max-sm:text-xl max-sm:text-center text-gray-600 dark:text-gray-300">
        My Name is
      </h3>
      <h1 className="font-outfit name_underline max-lg:after:mx-auto text-5xl font-bold leading-tight text-primary max-lg:text-center sm:text-6xl lg:text-7xl xl:text-8xl">
        {firstName} {middleName} <br className="hidden lg:block" />
        {lastName}
      </h1>
      <TextRotator />
    </>
  );
};
export default HeroTexts;
