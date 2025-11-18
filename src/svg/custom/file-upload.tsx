import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
    <svg
      width="48"
      height="53"
      viewBox="0 0 48 53"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M21 0H2C0.895431 0 0 0.89543 0 2V40C0 41.1046 0.895431 42 2 42H30C31.1046 42 32 41.1046 32 40V10H23C21.8954 10 21 9.10457 21 8V0Z"
        fill="#EFF4F6"
      />
      <path d="M32 18L26.5 13L21 8L32 10V18Z" fill="#E0E7EF" />
      <path
        d="M21 0L26.5 5L32 10H23C21.8954 10 21 9.10457 21 8V0Z"
        fill="#C4CACE"
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M32 24C24.8203 24 19 29.8203 19 37C19 44.1797 24.8203 50 32 50C39.1797 50 45 44.1797 45 37C45 29.8203 39.1797 24 32 24ZM32.7071 31.2929C32.5196 31.1054 32.2652 31 32 31C31.7348 31 31.4804 31.1054 31.2929 31.2929L27.2929 35.2929C26.9024 35.6834 26.9024 36.3166 27.2929 36.7071C27.6834 37.0976 28.3166 37.0976 28.7071 36.7071L31 34.4142L31 42C31 42.5523 31.4477 43 32 43C32.5523 43 33 42.5523 33 42L33 34.4142L35.2929 36.7071C35.6834 37.0976 36.3166 37.0976 36.7071 36.7071C37.0976 36.3166 37.0976 35.6834 36.7071 35.2929L32.7071 31.2929Z"
        fill="#104097"
      />
    </svg>
  );
};

export default Icon;
