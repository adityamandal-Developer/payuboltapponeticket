const getBorderStyle = (colors: string[]) => {
    if (colors.length === 1) {
        return colors[0]; // Single color border
    }

    // For multiple colors, create a gradient border
    return {
        borderImage: `linear-gradient(to right, ${colors.join(', ')}) 1`,
        borderWidth: 3,
    };
};