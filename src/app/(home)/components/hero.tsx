import type { FC, JSX } from "react";
import Image from "next/image";
import SectionHeader from "@/app/components/common/section-header";

const Hero: FC = (): JSX.Element => {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Image
        src="/hero_background.png"
        alt="Hero background"
        fill
        className="object-cover"
        priority
      />
      <div className="relative z-10 flex items-center h-full">
        <SectionHeader
          header="Hero Title"
          subtitle="Hero subtitle text here"
          headerSize="3xl"
          subtitleSize="xl"
          alignment="center"
          gap="md"
          headerColor="white"
          subtitleColor="white"
        />
      </div>
    </div>
  );
};

export default Hero;
