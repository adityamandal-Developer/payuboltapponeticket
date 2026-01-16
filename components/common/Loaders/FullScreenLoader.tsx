import React, { useEffect, useRef } from "react";
import { StyleSheet, Dimensions, Animated, Easing, Image, View } from "react-native";
import { CustomText } from "../Text/CustomText";
import { ms, mvs } from "react-native-size-matters";
import { useTheme } from "../../../theme/ThemeProvider";
import PoweredBy from "../PoweredBy/PoweredBy";
// import { Text, View } from "native-base";

interface FullScreenLoaderProps {
    text?: string; // Optional text prop
}

const { width, height } = Dimensions.get("window");

const FullScreenLoader: React.FC<FullScreenLoaderProps> = ({ text }) => {
    const { theme } = useTheme();
    const scaleAnim = useRef(new Animated.Value(1)).current; // Initial scale value is 1
    const opacityAnim = useRef(new Animated.Value(0.7)).current; // Initial opacity value is 0.7

    useEffect(() => {
        // Create the pulse animation for scale and opacity
        const pulse = Animated.loop(
            Animated.sequence([
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: 1.1,
                        duration: 500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 1,
                        duration: 500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ]),
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 0.7,
                        duration: 500,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ]),
            ])
        );

        pulse.start(); // Start the animation

        return () => pulse.stop(); // Clean up animation on component unmount
    }, [scaleAnim, opacityAnim]);

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            width: "100%",
            height: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: mvs(30),
            paddingBottom: mvs(12),
        },
        centerContent: {
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
        },
        logo: {
            // width: ms(220),
            // height: mvs(70),
            width: ms(150),
            height: mvs(150),
            resizeMode: "contain",
        },
        loadingText: {
            fontSize: ms(12),
            fontWeight: "500",
            color: theme.colors.primary[500],
            marginTop: mvs(-8), // Added some margin between logo and text
        },
        poweredByContainer: {
            flexDirection: 'row',
            alignItems: "center",
        }
    });

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            {/* Animated logo in the center */}
            <Animated.View style={[styles.centerContent, { transform: [{ scale: scaleAnim }], opacity: opacityAnim }]}>
                {/* <Image
                    source={require("../../../assets/images/poweredByLogo.png")}
                    alt='company-logo'
                    style={{
                        // width: 220,
                        width: 160,
                        height: 80,
                        alignSelf: 'center',
                        marginTop: -24,
                        marginBottom: 20,
                    }}
                    resizeMode="contain" // Adjust how the image scales
                /> */}
                <Image
                    source={require("../../../assets/images/OneTicketNewBlueLogo.png")}
                    alt={"company_logo"}
                    style={[
                        styles.logo,
                        // { transform: [{ scale: scaleAnim }], opacity: opacityAnim },
                    ]}
                />
                {/* <CustomText
                    style={[
                        styles.loadingText,
                        // { transform: [{ scale: scaleAnim }], opacity: opacityAnim }
                    ]}
                >
                    Powered by SAI-SequelString AI
                </CustomText> */}
            </Animated.View>

            {/* Powered by section at the bottom */}
            <PoweredBy />
        </View>
    );
};

export default FullScreenLoader;