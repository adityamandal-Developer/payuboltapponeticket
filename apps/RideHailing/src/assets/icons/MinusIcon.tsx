import React from 'react';
import Svg, { Line } from 'react-native-svg';

type MinusIconProps = {
    size?: number;
    color?: string;
};

const MinusIcon: React.FC<MinusIconProps> = ({ size = 24, color = 'black' }) => {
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
            {/* Horizontal line */}
            <Line x1="5" y1="12" x2="19" y2="12" />
        </Svg>
    );
};

export default MinusIcon;
