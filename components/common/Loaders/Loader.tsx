import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { G, Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const AnimatedLoader = ({ size, color }: any) => {
    const circles = Array.from({ length: 10 }, (_, i) => i); // Create an array of 10 items
    const animations = useRef(circles.map(() => new Animated.Value(0))).current;

    useEffect(() => {
        // Animate all circles with a staggered delay between them
        const animateCircles = () => {
            Animated.stagger(100, // Delay between the start of each circle's animation
                circles.map((_, i) =>
                    Animated.loop(
                        Animated.sequence([
                            Animated.timing(animations[i], {
                                toValue: 1,
                                duration: 1000,
                                easing: Easing.linear,
                                useNativeDriver: true,
                            }),
                            Animated.timing(animations[i], {
                                toValue: 0,
                                duration: 0,
                                useNativeDriver: true,
                            }),
                        ]),
                    )
                )
            ).start();
        };

        animateCircles();
    }, [animations]);

    const getCircleOpacity = (i: number) => animations[i].interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0], // Opacity fades from 1 to 0
    });

    const getCircleScale = (i: number) => animations[i].interpolate({
        inputRange: [0, 1],
        outputRange: [1.1, 1], // Circle scales down from 1.2 to 1
    });

    const positions = [
        { x: 80, y: 50, rotate: 0 },
        { x: 74, y: 67, rotate: 36 },
        { x: 59, y: 78, rotate: 72 },
        { x: 40, y: 78, rotate: 108 },
        { x: 25, y: 67, rotate: 144 },
        { x: 20, y: 50, rotate: 180 },
        { x: 25, y: 32, rotate: 216 },
        { x: 40, y: 21, rotate: 252 },
        { x: 59, y: 21, rotate: 288 },
        { x: 74, y: 32, rotate: 324 },
    ];

    return (
        <View>
            <Svg width={size} height={size} viewBox="0 0 100 100">
                {positions.map((pos, i) => (
                    <G key={i} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rotate})`}>
                        <AnimatedCircle
                            r={5}
                            fill={color}
                            fillOpacity={getCircleOpacity(i)}
                            transform={[{ scale: getCircleScale(i) }]}
                        />
                    </G>
                ))}
            </Svg>
        </View>
    );
};

const Loader = ({ size = 60, color = '#00b0f0' }) => (

    <View style={{ justifyContent: 'center', alignItems: 'center', paddingVertical: 2 }}>
        <AnimatedLoader size={size} color={color} />
    </View>
);

export default Loader;
