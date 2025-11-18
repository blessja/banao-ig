// Guide: While using this component, make sure to add relative positioning to the parent container.
import { FC, SVGProps } from "react";

interface IconProps extends SVGProps<SVGSVGElement> {}

const Icon: FC<IconProps> = ({ className, ...props }) => {
  return (
    <>
    <style>
        {`
          @keyframes moveRight {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(50%);
            }
          }

          .animated-component {
            position: absolute;
            top: 0;
            right: 0;
            z-index: 100;
            width: 200%;
            height: 8px;
            animation: moveRight 1s linear infinite;
            white-space: nowrap;
            background: linear-gradient(to right,
                #ec85f5 0%,
                #fb88a7 14%,
                #fdab8f 28%,
                #ffc76a 42%,
                #ec85f5 57%,
                #fb88a7 71%,
                #fdab8f 85%,
                #ffc76a 100%
            );
          }

          .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.7);
            z-index: 99;
            pointer-events: all;
          }

          .loader-container {
            position: absolute;
            top: 0;
            left: 0;
            overflow: hidden;
            height: 100%;
            width: 100%;
            z-index: 100;
          }
        `}
      </style>
    <div className="loader-container">
        <div className="overlay">
            <div className="animated-component"></div>
        </div> 
  </div>
    </>
);
};

export default Icon;

// import { FC, SVGProps } from "react";

// interface IconProps extends SVGProps<SVGSVGElement> {}

// const Icon: FC<IconProps> = ({ className, ...props }) => {
//   return (
//     <div className="fixed inset-0 flex justify-center items-center bg-black/5 backdrop-blur-lg">
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       viewBox="0 0 100 100"
//       preserveAspectRatio="xMidYMid"
//       width="238"
//       height="238"
//       style={{shapeRendering:"auto", display:"block", background: "rgba(255, 255, 255, 0)"}}
//       xmlnsXlink="http://www.w3.org/1999/xlink"
//       className={className}
//       {...props}
//     >
//       <g>
//         <circle
//           strokeWidth="5"
//           stroke="#475569"
//           fill="none"
//           r="0"
//           cy="50"
//           cx="50"
//         >
//           <animate
//             begin="0s"
//             calcMode="spline"
//             keySplines="0 0.2 0.8 1"
//             keyTimes="0;1"
//             values="0;40"
//             dur="1.1111111111111112s"
//             repeatCount="indefinite"
//             attributeName="r"
//           ></animate>
//           <animate
//             begin="0s"
//             calcMode="spline"
//             keySplines="0.2 0 0.8 1"
//             keyTimes="0;1"
//             values="1;0"
//             dur="1.1111111111111112s"
//             repeatCount="indefinite"
//             attributeName="opacity"
//           ></animate>
//         </circle>
//         <circle
//           strokeWidth="5"
//           stroke="#0f172a"
//           fill="none"
//           r="0"
//           cy="50"
//           cx="50"
//         >
//           <animate
//             begin="-0.5555555555555556s"
//             calcMode="spline"
//             keySplines="0 0.2 0.8 1"
//             keyTimes="0;1"
//             values="0;40"
//             dur="1.1111111111111112s"
//             repeatCount="indefinite"
//             attributeName="r"
//           ></animate>
//           <animate
//             begin="-0.5555555555555556s"
//             calcMode="spline"
//             keySplines="0.2 0 0.8 1"
//             keyTimes="0;1"
//             values="1;0"
//             dur="1.1111111111111112s"
//             repeatCount="indefinite"
//             attributeName="opacity"
//           ></animate>
//         </circle>
//         <g></g>
//       </g>
//     </svg>
//     </div>
//   );
// };

// export default Icon;