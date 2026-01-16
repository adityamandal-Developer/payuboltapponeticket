import React from "react";
import { SvgXml } from "react-native-svg";

interface StarIconProps {
    filled?: boolean;
    size?: number;
    color?: string;
    strokeWidth?: number;
}

const StarIcon: React.FC<StarIconProps> = ({
    filled = false,
    size = 24,
    color = "#000",
    strokeWidth = 1
}) => {
    const starSvg = filled
        ? `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .587l3.668 7.568L24 9.423l-6 5.857L19.335 24 12 19.897 4.665 24 6 15.28 0 9.423l8.332-1.268z"/>
    </svg>`
        : `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width=${strokeWidth} stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>`;

    return <SvgXml xml={starSvg} />;
};

export default StarIcon;
