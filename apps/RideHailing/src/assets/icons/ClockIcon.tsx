import React from 'react';
import { SvgXml } from 'react-native-svg';

interface ClockIconProps {
    color?: string;
    size?: number;
}

const ClockIcon: React.FC<ClockIconProps> = ({
    color = '#000',
    size = 24,
}) => {
    const ClockSvg = `
    <svg fill=${color} height=${size} width=${size} viewBox="0 0 32 32" id="Outlined" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title></title> <g id="Fill"> <path d="M16,2A14,14,0,1,0,30,16,14,14,0,0,0,16,2Zm0,26A12,12,0,1,1,28,16,12,12,0,0,1,16,28Z"></path> <path d="M17,7H15v8.52a2,2,0,0,0,.75,1.56l4.63,3.7,1.24-1.56L17,15.52Z"></path> </g> </g></svg>
    `;

    return <SvgXml xml={ClockSvg} />;
};

export default ClockIcon;
