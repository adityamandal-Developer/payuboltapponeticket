import React from 'react';
import Svg, { Path } from 'react-native-svg';

type ChevronRightIconProps = {
    size?: number;
    color?: string;
};

const ChevronRightIcon: React.FC<ChevronRightIconProps> = ({ size = 24, color = 'black' }) => {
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
            <Path d="M9 18l6-6-6-6" />
        </Svg>
    );
};

export default ChevronRightIcon;
