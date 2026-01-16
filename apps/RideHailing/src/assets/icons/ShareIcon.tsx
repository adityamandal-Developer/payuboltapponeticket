import React from 'react';
import { SvgXml } from 'react-native-svg';

interface ShareIconProps {
    color?: string;
    size?: number;
}

const ShareIcon: React.FC<ShareIconProps> = ({
    color = '#000000',
    size = 24,
}) => {
    const shareSvg = `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 16.08C17.24 16.08 16.56 16.38 16.04 16.85L8.91 12.7C8.96 12.47 9 12.24 9 12C9 11.76 8.96 11.53 8.91 11.3L15.96 7.24C16.5 7.75 17.23 8.08 18 8.08C19.66 8.08 21 6.74 21 5.08C21 3.42 19.66 2.08 18 2.08C16.34 2.08 15 3.42 15 5.08C15 5.32 15.04 5.55 15.09 5.78L8.04 9.83C7.5 9.32 6.77 9 6 9C4.34 9 3 10.34 3 12C3 13.66 4.34 15 6 15C6.77 15 7.5 14.68 8.04 14.17L15.16 18.32C15.11 18.54 15.08 18.77 15.08 19C15.08 20.66 16.42 22 18.08 22C19.74 22 21.08 20.66 21.08 19C21.08 17.34 19.74 16 18.08 16Z" />
    </svg>
    `;

    return <SvgXml xml={shareSvg} />;
};

export default ShareIcon;
