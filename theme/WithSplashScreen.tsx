import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View, Image } from "react-native";
import { ms, mvs } from "react-native-size-matters";
import { useTheme } from "./ThemeProvider";
import PoweredBy from "../components/common/PoweredBy/PoweredBy";

export function WithSplashScreen({
    children,
    isAppReady,
}: {
    isAppReady: boolean;
    children: React.ReactNode;
}) {
    const [isSplashAnimationComplete, setIsSplashAnimationComplete] = useState(false);

    return (
        <>
            {isAppReady && isSplashAnimationComplete && children}
            <Splash
                isAppReady={isAppReady}
                // isAppReady={false}
                onAnimationComplete={() => setIsSplashAnimationComplete(true)}
            />
        </>
    );
}

const Splash = ({ isAppReady, onAnimationComplete }: {
    isAppReady: boolean;
    onAnimationComplete: () => void;
}) => {
    const { theme } = useTheme();
    const containerOpacity = useRef(new Animated.Value(1)).current;
    const imageScale = useRef(new Animated.Value(0.8)).current;
    const textOpacity = useRef(new Animated.Value(0)).current;
    const minimumTimeRef = useRef<NodeJS.Timeout>();

    useEffect(() => {
        // Clear timeout if component unmounts
        return () => {
            if (minimumTimeRef.current) {
                clearTimeout(minimumTimeRef.current);
            }
        };
    }, []);

    useEffect(() => {
        // Logo scale animation
        Animated.spring(imageScale, {
            toValue: 1,
            friction: 2,
            tension: 40,
            useNativeDriver: true,
        }).start();

        // Text fade-in animation
        Animated.timing(textOpacity, {
            toValue: 1,
            duration: 800,
            delay: 300,
            useNativeDriver: true,
        }).start();

        // Set minimum display time (e.g., 2000ms = 2 seconds)
        minimumTimeRef.current = setTimeout(() => {
            // Fade out when app is ready and minimum time has passed
            if (isAppReady) {
                Animated.timing(containerOpacity, {
                    toValue: 0,
                    duration: 600,
                    delay: 300,
                    useNativeDriver: true,
                }).start(() => {
                    onAnimationComplete();
                });
            }
        }, 2000); // Minimum 2 seconds display time

        // If app takes longer than minimum time, handle it here
        if (isAppReady) {
            // Animation will be handled by the timeout above
            return;
        }
    }, [isAppReady]);

    const styles = StyleSheet.create({
        container: {
            ...StyleSheet.absoluteFillObject,
            justifyContent: 'center',
            alignItems: 'center',
        },
        content: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        centerContent: {
            justifyContent: "center",
            alignItems: "center",
        },
        logo: {
            width: ms(150),
            height: mvs(150),
        },
        loadingText: {
            fontSize: 14,
            fontWeight: "500",
            color: theme.colors.primary[500],
            marginTop: mvs(-8),
        },
        poweredByContainer: {
            marginBottom: mvs(12),
        }
    });

    return (
        <Animated.View
            style={[styles.container, { backgroundColor: theme.colors.background, opacity: containerOpacity }]}
            pointerEvents={isAppReady ? "none" : "auto"}
        >
            <View style={styles.content}>
                <Animated.View style={[styles.centerContent, { transform: [{ scale: imageScale }] }]}>
                    <Image
                        source={require("../assets/images/OneTicketNewBlueLogo.png")}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </Animated.View>
            </View>

            <View style={styles.poweredByContainer}>
                <PoweredBy />
            </View>
        </Animated.View>
    );
};

export default Splash;