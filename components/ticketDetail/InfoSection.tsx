import React, { useState } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { ms, mvs } from "react-native-size-matters";
import { useTheme } from "../../theme/ThemeProvider";
import { CustomText } from "../common/Text/CustomText";
import ChevronUpIcon from "../../assets/icons/ChevronUpIcon";
import ChevronDownIcon from "../../assets/icons/ChevronDownIcon";

const InfoSection: React.FC = () => {
    const { theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <View
            style={[
                styles.container,
                {
                    backgroundColor: theme.colors.warning[100],
                    borderColor: theme.colors.warning[300],
                },
            ]}
        >
            {/* Header */}
            <Pressable onPress={() => setIsOpen(!isOpen)} style={styles.header}>
                <CustomText
                    variant="labelLarge"
                    style={{ color: theme.colors.warning[800], fontWeight: "600" }}
                >
                    Info
                </CustomText>

                {isOpen ? (
                    <ChevronUpIcon size={ms(20)} color={theme.colors.text} />
                ) : (
                    <ChevronDownIcon size={ms(20)} color={theme.colors.text} />
                )}
            </Pressable>

            {isOpen && (
                <View style={styles.content}>
                    <CustomText
                        variant="body2"
                        style={[styles.contentText, { color: theme.colors.warning[800] }]}
                    >
                        • Keep your phone brightness at maximum. For any issues, contact Metro
                        Support. A physical QR slip will be provided if needed.
                    </CustomText>

                    <CustomText
                        variant="body2"
                        style={[styles.contentText, { color: theme.colors.warning[800] }]}
                    >
                        • If money is deducted but QR is not visible, your refund will be processed automatically.
                    </CustomText>

                    <CustomText
                        variant="body2"
                        style={[styles.contentText, { color: theme.colors.warning[800] }]}
                    >
                        • If QR is not visible, please refresh the screen.
                    </CustomText>

                    <CustomText
                        variant="body2"
                        style={[styles.contentText, { color: theme.colors.warning[800] }]}
                    >
                        • Internet connection is required. Offline ticket viewing is not available yet.
                    </CustomText>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderRadius: ms(8),
        padding: ms(12),
        // marginVertical: mvs(8),
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    content: {
        marginTop: mvs(8),
    },
    contentText: {
        lineHeight: 20,
        marginBottom: mvs(6), // space between points
    }
});

export default InfoSection;
