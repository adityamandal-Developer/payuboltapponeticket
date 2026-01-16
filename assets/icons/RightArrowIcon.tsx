import React from 'react';
import Svg, { Path } from 'react-native-svg';

type RightArrowIconProps = {
    size?: number;
    color?: string;
};

const RightArrowIcon: React.FC<RightArrowIconProps> = ({ size = 24, color = 'black' }) => {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {/* Arrow line */}
            <Path d="M5 12h14" />
            {/* Arrowhead */}
            <Path d="M13 6l6 6-6 6" />
        </Svg>
    );
};

export default RightArrowIcon;
