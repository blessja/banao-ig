// src/icons/Cross.tsx
import React from "react";

interface IconProps {
	className?: string;
	width?: number | string;
	height?: number | string;
}

const Cross: React.FC<IconProps> = ({ className, width = 36, height = 36 }) => (
	<svg
    className={className}
    width={width}
    height={height}
		viewBox="0 0 32 32"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M10.0485 8.35147C9.5799 7.88284 8.8201 7.88284 8.35147 8.35147C7.88284 8.8201 7.88284 9.5799 8.35147 10.0485L14.3029 16L8.35147 21.9515C7.88284 22.4201 7.88284 23.1799 8.35147 23.6485C8.8201 24.1172 9.5799 24.1172 10.0485 23.6485L16 17.6971L21.9515 23.6485C22.4201 24.1172 23.1799 24.1172 23.6485 23.6485C24.1172 23.1799 24.1172 22.4201 23.6485 21.9515L17.6971 16L23.6485 10.0485C24.1172 9.5799 24.1172 8.8201 23.6485 8.35147C23.1799 7.88284 22.4201 7.88284 21.9515 8.35147L16 14.3029L10.0485 8.35147Z"
			fill="#C5C8CD"
		/>
	</svg>
);

export default Cross;
