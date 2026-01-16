import React, { useState, useRef } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
} from "react-native";
import StarIcon from "../../../assets/icons/StarIcon";
import AppButton from "../AppButton";

type RatingSectionProps = {
    onStarPress?: (rating: number) => void;
    onSubmit: (rating: number) => void;
};

const RatingSection: React.FC<RatingSectionProps> = ({ onStarPress, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handleRating = (value: number) => {
        setRating(value);

        Animated.sequence([
            Animated.timing(scaleAnim, {
                toValue: 1.1,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const getEmoji = (value: number) => {
        if (value <= 2) return "😕";
        if (value === 3) return "😐";
        if (value === 4) return "😊";
        return "😍";
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Rate your ride</Text>
                <Text style={styles.subtitle}>
                    Your feedback will help us to improve customer experience
                </Text>
            </View>

            {/* Stars + Emoji */}
            <Animated.View
                style={[styles.starRow, { transform: [{ scale: scaleAnim }] }]}
            >
                {[1, 2, 3, 4, 5].map((i) => {
                    const showEmoji = rating === i;
                    const isFilled = i < rating;
                    const color = isFilled ? "#facc15" : "#7C7C7C"; // yellow for filled, gray for unfilled

                    return (
                        <TouchableOpacity
                            key={i}
                            onPress={() => {
                                handleRating(i);
                                onStarPress?.(i);
                            }}
                            activeOpacity={0.8}
                            style={styles.starWrapper}
                        >
                            {showEmoji ? (
                                <Text style={styles.emoji}>{getEmoji(i)}</Text>
                            ) : (
                                <StarIcon filled={isFilled} size={38} color={color} />
                            )}
                        </TouchableOpacity>
                    );
                })}

            </Animated.View>
                <View style={styles.buttonContainer}>

                <AppButton
                style={{flex: 1}}
                    title="Skip"
                    variant="outline"
                    onPress={() => onSubmit(rating)}
                    />
                <AppButton
                style={{flex: 1}}
                    title="Submit"
                    variant="primary"
                    disabled={rating === 0}
                    onPress={() => onSubmit(rating)}
                    />
                    </View>
        </View>
    );
};

export default RatingSection;

const styles = StyleSheet.create({
    container: {
        gap: 16,
    },
    header: {
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        gap: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#111",
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 19.6,
        fontWeight: "500",
        color: "#7C7C7C",
        textAlign: "center",
    },
    starRow: {
        flexDirection: "row",
        justifyContent: "center",
    },
    starWrapper: {
        marginHorizontal: 4,
    },
    emoji: {
        fontSize: 34,
    },
    buttonContainer:{
        marginHorizontal: 16,
        flexDirection: "row",
        gap: 12,
        marginTop: 16
    }
});
