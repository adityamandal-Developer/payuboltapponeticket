import React from 'react';
import { SvgXml } from 'react-native-svg';

interface CloseIconProps {
    color?: string;
    size?: number;
}

const CloseIcon: React.FC<CloseIconProps> = ({
    color = '#000000',
    size = 24,
}) => {
    const CloseSvg = `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Menu / Close_SM"> <path id="Vector" d="M16 16L12 12M12 12L8 8M12 12L16 8M12 12L8 16" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g> </g></svg>
    `;

    return <SvgXml xml={CloseSvg} />;
};

export default CloseIcon;
