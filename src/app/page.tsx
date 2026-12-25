import HeroModern from "@/components/features/HeroModern";
import CreationsModern from "@/components/features/CreationsModern";
import ProjectsModern from "@/components/features/ProjectsModern";
import ExperienceModern from "@/components/features/ExperienceModern";
import TechArsenalModern from "@/components/features/TechArsenalModern";
import LatestWritingModern from "@/components/features/LatestWritingModern";
import LandingThreeBackground from "@/components/visuals/LandingThreeBackground";

export default function Home() {
  return (
    <div className="flex flex-col space-y-4">
      <LandingThreeBackground />
      <HeroModern />
      <CreationsModern />
      <ProjectsModern />
      <ExperienceModern />
      <TechArsenalModern />
      <LatestWritingModern />
    </div>
  );
}
