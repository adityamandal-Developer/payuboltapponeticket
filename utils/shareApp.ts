import Share from 'react-native-share';
// import { Image, Platform } from 'react-native';
// import RNFS from 'react-native-fs';

export const shareApp = async () => {
    try {
        const appLink = 'https://oneticket-prod-dashboard.sequelstring.com/dynamic-url/redirect';
        const message = 'One-tap metro tickets for multiple cities! Download OneTicket and never stand in line again. Get it now: ';

        // Get the image resource URI (this works in production)
        // const image = require('../assets/images/shareAppQR.png');
        // const imageUri = Image.resolveAssetSource(image).uri;

        // In development, the URI will be http://localhost..., which we can't read directly
        // So we need to copy it to a local file first
        // let localImagePath = imageUri;

        // if (imageUri.startsWith('http')) {
        //     // This is a development environment
        //     const downloadDest = `${RNFS.CachesDirectoryPath}/shareAppQR.png`;
        //     await RNFS.downloadFile({
        //         fromUrl: imageUri,
        //         toFile: downloadDest,
        //     }).promise;
        //     localImagePath = downloadDest;
        // }

        // Read the local file as base64
        // const base64Image = await RNFS.readFile(localImagePath, 'base64');

        // Create share options
        const shareOptions = {
            title: 'Share App',
            message: `${message} ${appLink}`,
            // url: `data:image/png;base64,${base64Image}`,
            // type: 'image/png',
            failOnCancel: false,
        };

        await Share.open(shareOptions);
    } catch (error) {
        console.log('Error sharing app:', error);
    }
};