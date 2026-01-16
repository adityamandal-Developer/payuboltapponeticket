export const formatCords = (coords: string) => {
    const [latitude, longitude] = coords.split(',').map(Number);
    return { latitude, longitude };
}