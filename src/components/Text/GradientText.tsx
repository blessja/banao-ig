"use client";

import React, { FC } from "react";

interface SliderProps {
    text: String
}

const GradientTextComponent: FC<SliderProps> = ({ text }) => {

    return (
        <p className="text-transparent bg-clip-text bg-gradient-to-br from-[#6F0CD3] to-[#39B4BF]">
            {text}
        </p>
    );
};

export default GradientTextComponent;
