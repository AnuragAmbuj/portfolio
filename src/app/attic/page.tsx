import { challengeRepository } from "@/services/attic";
import ChallengeGrid from "@/components/attic/ChallengeGrid";
import AtticHeader from "@/components/attic/AtticHeader";

export default async function AtticPage() {
  const challenges = await challengeRepository.getAll();

  return (
    <main className="min-h-screen max-w-[1280px] mx-auto px-5 md:px-10 pt-14 pb-20">
      <AtticHeader />
      <ChallengeGrid challenges={challenges} />
    </main>
  );
}
