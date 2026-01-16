import React from 'react';
import Svg, { Path } from 'react-native-svg';

type ChevronLeftIconProps = {
    size?: number;
    color?: string;
};

const ChevronLeftIcon: React.FC<ChevronLeftIconProps> = ({ size = 24, color = 'black' }) => {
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
            <Path d="M15 18l-6-6 6-6" />
        </Svg>
    );
};

export default ChevronLeftIcon;
