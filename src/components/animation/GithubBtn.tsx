import { Github } from "lucide-react";
import Link from "next/link";

const GithubBtn = () => {
  return (
    <Link
      href={"https://github.com/abid0-07"}
      target="_blank"
      rel="noopener noreferrer"
      className=" animate-pulse absolute left-0 bottom-16 sm:bottom-5 flex rounded-r-full justify-center items-center gap-2 z-50 w-fit h-fit p-2 shadow-md  border-y border-r  border-black hover:bg-primary hover:text-white hover:animate-none "
    >
      <Github />
      <span className="font-outfit text-2xl max-sm:text-xl font-semibold">
        Github
      </span>
    </Link>
  );
};

export default GithubBtn;
