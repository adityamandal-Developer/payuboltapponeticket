import React from "react";
import { View, Image, StyleSheet, Text, ViewStyle } from "react-native";
import FrontTaxtIcon from "../../../assets/icons/FrontTaxtIcon";
import AppButton from "../AppButton";

interface EmptyStateProps {
    title: string;
    description?: string;
    imageWidth?: number;
    imageHeight?: number;
    variant?: "default" | "noPadding";
    onPressBookARide?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({
    title,
    description,
    variant = "default",
    onPressBookARide
}) => {
    const styles = StyleSheet.create({
        container: {
            marginTop: 100,
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: variant === "default" ? 24 : 0,
        } as ViewStyle,
        image: {
            alignSelf: "center",
        },
        title: {
            color: "#000000",
            fontWeight: "500",
            marginTop: variant === "default" ? 12 : 0,
            fontSize: 16,
            textAlign: "center",
        },
        description: {
            color: "#777",
            marginTop: 8,
            textAlign: "center",
            fontSize: 14,
            paddingHorizontal: 24,
        },
    });

    return (
        <View style={styles.container}>
            <View style={styles.image}>
                <FrontTaxtIcon />
            </View>
            <Text style={styles.title}>{title}</Text>
            {description && <Text style={styles.description}>{description}</Text>}
            <AppButton
                title="Book a ride"
                variant="outline"
                style={{ width: 220, marginTop: 24 }}
                onPress={() => {onPressBookARide && onPressBookARide()}}
            />
        </View>
    );
};

export default EmptyState;
