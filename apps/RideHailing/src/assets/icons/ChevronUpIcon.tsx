import React from 'react';
import Svg, { Path } from 'react-native-svg';

type ChevronUpIconProps = {
    size?: number;
    color?: string;
};

const ChevronUpIcon: React.FC<ChevronUpIconProps> = ({ size = 24, color = 'black' }) => {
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
            <Path d="M18 15l-6-6-6 6" />
        </Svg>
    );
};

export default ChevronUpIcon;