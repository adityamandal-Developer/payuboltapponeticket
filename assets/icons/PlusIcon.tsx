import React from 'react';
import Svg, { Line } from 'react-native-svg';

type PlusIconProps = {
    size?: number;
    color?: string;
};

const PlusIcon: React.FC<PlusIconProps> = ({ size = 24, color = 'black' }) => {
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
            {/* Vertical line */}
            <Line x1="12" y1="5" x2="12" y2="19" />
            {/* Horizontal line */}
            <Line x1="5" y1="12" x2="19" y2="12" />
        </Svg>
    );
};

export default PlusIcon;
