import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

type ChangeIconProps = {
    size?: number;
    color?: string;
    strokeWidth?: number;
};

const ChangeIcon: React.FC<ChangeIconProps> = ({ size = 24, color = 'black', strokeWidth = 4 }) => {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
        >
            {/* Background rectangle (if needed, can be omitted) */}
            <Rect
                width="48"
                height="48"
                fill="white"
                fillOpacity="0.01"
            />
            {/* First arrow */}
            <Path
                d="M18 31H38V5"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Second arrow */}
            <Path
                d="M30 21H10V43"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Arrowhead at the top-right */}
            <Path
                d="M44 11L38 5L32 11"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Arrowhead at the bottom-left */}
            <Path
                d="M16 37L10 43L4 37"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

export default ChangeIcon;
