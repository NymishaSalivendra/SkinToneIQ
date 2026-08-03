import HeroContent from "./HeroContent";
import HeroIllustration from "./HeroIllustration";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDFB] via-[#FFF8F2] to-[#FFF3EC]">
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row">
        <div className="flex-1">
          <HeroContent />
        </div>

        <div className="flex flex-1 justify-center">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}