import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface DigiShortLogoProps {
    size?: number;
}

const DigiShortLogo: React.FC<DigiShortLogoProps> = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M13.3433 16.75L18.7367 7.28L14.3367 7.25L8.99335 16.75H13.3433Z" fill="#FB8B0B" />
        <Path d="M18.2067 16.75L23.6667 7.28L19.2133 7.25L13.8033 16.75H18.2067Z" fill="#10AD4F" />
        <Path d="M7.07668 16.75H1.65668L7.07668 7.26333C7.57001 7.25333 10.7467 7.24 10.87 7.26333C11.0233 7.29333 11.5067 7.42 12.0167 8.22333C12.4233 8.86667 12.1867 9.83666 12.0167 10.24C11.1767 11.78 9.35001 15.0467 8.76001 15.79C8.17001 16.5333 7.39334 16.74 7.08001 16.75H7.07668Z" fill="#1D76BC" />
        <Path d="M1.02331 16.75L6.46665 7.25H5.80331L0.333313 16.75H1.02331Z" fill="#00AEEF" />
    </Svg>
);

export default DigiShortLogo;
