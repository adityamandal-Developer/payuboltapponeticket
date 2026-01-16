import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

type LocationIconProps = {
    size?: number;
    color?: string;
    strokeWidth?: number;
};

const LocationIcon: React.FC<LocationIconProps> = ({ size = 24, color = 'black', strokeWidth = 4 }) => {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
        >
            <Path
                d="M24 42C24 42 8 28 8 18C8 10.268 14.268 4 22 4C29.732 4 36 10.268 36 18C36 28 24 42 24 42Z"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Circle
                cx="22"
                cy="18"
                r="4"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
};

export default LocationIcon;