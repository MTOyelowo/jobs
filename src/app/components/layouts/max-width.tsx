import type { FC, JSX, ReactNode } from "react";
import classNames from "classnames";

interface Props {
  children?: ReactNode;
  className?: string;
}

const MaxWidth: FC<Props> = ({ children, className }): JSX.Element => {
  return (
    <div
      className={classNames(
        "w-full max-w-[1440px] mx-auto px-4 md:px-10 lg:px-[7rem]",
        className
      )}
    >
      {children}
    </div>
  );
};

export default MaxWidth;
