import Heading from "@/components/Heading";
import SkillsFooter from "@/components/SkillsFotter";
import { Badge } from "@/components/ui/badge";
import { LightbulbIcon } from "lucide-react";
import FramerWrapper from "@/components/animation/FramerWrapper";
import { portfolioConfig } from "@/config/portfolio.config";
import ScrollContainer from "@/components/ScrollContainer";

const { skills } = portfolioConfig;

const sections = [
  {
    title: "Security Tools",
    description:
      "What I use to find, test and investigate: Nessus and Acunetix for vulnerability scanning, Appknox and MobSF for Android and iOS app assessments, Burp Suite, Nmap and Metasploit for manual testing, and Splunk, Wazuh and Autopsy for detection and forensics.",
    items: skills.securityTools,
  },
  {
    title: "Scripting & Automation",
    description:
      "Python and Bash for the repetitive parts of security work: parsing scan output and logs, and turning raw Nessus exports into executive-ready reports. JavaScript for reading and testing the web applications I assess.",
    items: skills.scripting,
  },
  {
    title: "Infrastructure Security",
    description:
      "Baseline OS hardening of RHEL 9 and Windows 11 servers, network intrusion detection with custom Suricata rules, and host-level containment with iptables.",
    items: skills.infrastructure,
  },
  {
    title: "Standards & Frameworks",
    description:
      "How I prioritise and report: OWASP Top 10 to structure application testing, CVSS to rate severity, MITRE ATT&CK to map detections to real attacker techniques, and NIST CSF and ISO 27001 for policies, SOPs and compliance work.",
    items: skills.methodologies,
  },
  {
    title: "Programming Languages",
    description:
      "From my software engineering degree. Being able to read and write code lets me trace a vulnerability to its source and explain the fix in terms developers can act on.",
    items: skills.programmingLanguages,
  },
  {
    title: "Frameworks & Libraries",
    description:
      "Web stacks I have built with, which makes it easier to understand how modern applications and their APIs are put together when I test them.",
    items: skills.frameworks,
  },
  {
    title: "Development Tools",
    description:
      "Version control, databases and API tooling from day-to-day development work. Postman also doubles as a quick way to probe APIs during testing.",
    items: skills.tools,
  },
  {
    title: "Data & Machine Learning",
    description:
      "Tools from my research and data work, from training models in TensorFlow and Keras to building dashboards in Power BI and Looker Studio.",
    items: skills.ml,
  },
];

const skillPage = () => {
  return (
    <ScrollContainer>
      {/* SKILLS PAGE */}
      <div className="h-full w-full relative flex flex-col items-start gap-5 overflow-hidden px-4 max-sm:px-2">
        <Badge variant="secondary" className="gap-1.5 py-1 max-sm:text-xs">
          <LightbulbIcon className="w-4 h-4 max-sm:w-3 max-sm:h-3" />
          My Skills
        </Badge>
        <div className="flex flex-col gap-8 w-full">
          <div className="flex flex-col gap-3">
            <Heading>My Technical Skills</Heading>
            <FramerWrapper y={0} x={24}>
              <p className="font-inter text-xl w-full max-w-3xl text-primary max-sm:text-base">
                I work on both sides of security: finding weaknesses in web
                and mobile applications, and building the monitoring and
                controls that catch attackers once systems are live. At Nagad
                that means vulnerability scanning and VAPT, mobile app
                assessments, server hardening, and firewall and alert triage.
                In my own labs I write detection rules for Wazuh, Suricata and
                Splunk and test them against MITRE ATT&amp;CK techniques. A
                software engineering background means I can read the code I
                am testing, not just the scanner output.
              </p>
            </FramerWrapper>
          </div>

          {sections.map((section, i) => (
            <FramerWrapper
              key={section.title}
              y={40}
              delay={0.3 + i * 0.02}
              className="block w-full"
            >
              <h2 className="relative mb-2 flex gap-2 font-outfit text-2xl font-semibold text-primary max-sm:text-xl">
                {section.title}
              </h2>
              <p className="mb-4 max-w-3xl font-inter text-base text-muted-foreground max-sm:text-sm">
                {section.description}
              </p>
              <div className="w-full grid grid-cols-7 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-4">
                <SkillsFooter items={section.items} />
              </div>
            </FramerWrapper>
          ))}
        </div>
      </div>
    </ScrollContainer>
  );
};

export default skillPage;
