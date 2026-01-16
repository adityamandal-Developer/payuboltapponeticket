import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

type PinIconProps = {
    width?: number;
    height?: number;
    size?: number;
    color?: string;
};

const PinIcon: React.FC<PinIconProps> = ({ width = 36, height = 36, color = "#068AFF" }) => {
    return (
        <Svg width={width} height={height} viewBox="0 0 36 64" fill="none">
            <Circle cx="18" cy="52" r="12" fill={color} fill-opacity="0.2" />
            <Circle cx="18" cy="52" r="6.5" fill={color} stroke="white" />
            <Path d="M36 18C36 27.9411 27.9411 36 18 36C8.05887 36 0 27.9411 0 18C0 8.05887 8.05887 0 18 0C27.9411 0 36 8.05887 36 18ZM13.68 18C13.68 20.3859 15.6141 22.32 18 22.32C20.3859 22.32 22.32 20.3859 22.32 18C22.32 15.6141 20.3859 13.68 18 13.68C15.6141 13.68 13.68 15.6141 13.68 18Z" fill="#068AFF" />
            <Rect x="18" y="36" width="1" height="16" fill="#068AFF" />
        </Svg>
    );
};

export default PinIcon;