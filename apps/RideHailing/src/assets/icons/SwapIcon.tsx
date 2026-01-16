import React from 'react';
import { SvgXml } from 'react-native-svg';

interface SwapIconProps {
    color?: string;
    size?: number;
}

const SwapIcon: React.FC<SwapIconProps> = ({
    color = '#000',
    size = 24,
}) => {
    const SwapSvg = `
    <svg viewBox="0 0 16 16" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill=${color} height=${size} width=${size}><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <rect width="16" height="16" id="icon-bound" fill="none"></rect> <path d="M5,16L5,4.8L2.4,7.4L1,6L7,0L7,16L5,16ZM11,11.2L13.6,8.6L15,10L9,16L9,0L11,0L11,11.2Z"></path> </g></svg>
    `;

    return <SvgXml xml={SwapSvg} />;
};

export default SwapIcon;
