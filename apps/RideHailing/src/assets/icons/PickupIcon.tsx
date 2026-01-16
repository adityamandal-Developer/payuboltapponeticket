import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

type PickupIconProps = {
    size?: number;
    color?: string;
};
const PickupIcon = ({ size = 24, color = "#068AFF" }: PickupIconProps) => {
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="12" fill={color} fillOpacity="0.2" />
            <Circle cx="12" cy="12" r="6.5" fill={color} stroke="white" />
        </Svg>

    )
}

export default PickupIcon;