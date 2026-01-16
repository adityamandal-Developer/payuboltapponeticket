import React from 'react';
import { SvgXml } from 'react-native-svg';

interface TickIconProps {
    color?: string;
    size?: number;
}

const TickIcon: React.FC<TickIconProps> = ({
    color = '#000000',
    size = 24,
}) => {
    const TickSvg = `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M4.89163 13.2687L9.16582 17.5427L18.7085 8" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
    `;

    return <SvgXml xml={TickSvg} />;
};

export default TickIcon;
