import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

type HelpIconProps = {
    size?: number;
    color?: string;
};

const HelpIcon: React.FC<HelpIconProps> = ({ size = 24, color = 'black' }) => {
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
            <Circle cx="12" cy="12" r="10" />

            <Path d="M9.5 9a2.5 2.5 0 1 1 5 0c0 1.5-2.5 2-2.5 4" />
            <Path d="M12 17h.01" />
        </Svg>
    );
};

export default HelpIcon;
