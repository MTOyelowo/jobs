import type { FC, JSX } from "react";
import Image from "next/image";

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
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Hero Title</h1>
          <p className="text-xl">Hero subtitle text here</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
