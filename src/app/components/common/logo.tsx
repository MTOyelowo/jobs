import type { FC, JSX } from "react";
// import logo from "/logo.svg";
import Image from "next/image";

interface Props {
  width?: number;
  height?: number;
}

const Logo: FC<Props> = ({ width = 151, height = 36 }): JSX.Element => {
  return (
    <div className="relative" style={{ width, height }}>
      <Image src={"/logo.svg"} alt="Logo" fill className="object-cover" />
    </div>
  );
};

export default Logo;
