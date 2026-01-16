import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
    View,
    Text,
    Pressable,
    LayoutAnimation,
    Platform,
    UIManager,
    StyleSheet,
    Dimensions,
    Animated
} from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface TabItem {
    id: string;
    title: string;
}

interface TabProps {
    tabs: TabItem[];
    activeTab: string;
    onChange: (tabId: string) => void;
}

const Tabs: React.FC<TabProps> = ({ tabs, activeTab, onChange }) => {
    const { theme } = useTheme();
    const [containerWidth, setContainerWidth] = useState(Dimensions.get('window').width);
    const [isAnimating, setIsAnimating] = useState(false);
    const indicatorAnim = useRef(new Animated.Value(0)).current;

    const handleTabPress = useCallback((tabId: string) => {
        if (isAnimating) return;

        setIsAnimating(true);
        LayoutAnimation.configureNext(
            {
                duration: 300,
                create: {
                    type: LayoutAnimation.Types.linear,
                    property: LayoutAnimation.Properties.opacity,
                },
                update: {
                    type: LayoutAnimation.Types.spring,
                    springDamping: 0.7,
                },
            },
            () => setIsAnimating(false)
        );

        onChange(tabId);
    }, [isAnimating, onChange]);

    const indicatorStyle = useMemo(() => {
        const activeIndex = tabs.findIndex(t => t.id === activeTab);
        const safeIndex = Math.max(0, Math.min(activeIndex, tabs.length - 1));
        const tabWidth = (containerWidth - mvs(10)) / tabs.length;

        return {
            left: safeIndex * tabWidth,
            width: tabWidth,
        };
    }, [activeTab, tabs, containerWidth]);

    // Animate the indicator when position changes
    useEffect(() => {
        Animated.spring(indicatorAnim, {
            toValue: indicatorStyle.left,
            useNativeDriver: false, // 'left' property not supported for native driver
            bounciness: 0,
            speed: 12,
        }).start();
    }, [indicatorStyle.left]);

    const styles = StyleSheet.create({
        container: {
            width: '100%',
        },
        tabsContainer: {
            backgroundColor: theme.colors.transparent,
            borderWidth: 1,
            borderColor: theme.colors.primary[500],
            borderRadius: 100,
            padding: mvs(4),
        },
        tabsInner: {
            flexDirection: 'row',
            position: 'relative',
        },
        tabItem: {
            flex: 1,
            paddingVertical: mvs(8),
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10
        },
        tabText: {
            fontSize: ms(14),
            letterSpacing: 0.5,
        },
        activeTabText: {
            color: theme.colors.white,
            fontWeight: 'bold',
        },
        inactiveTabText: {
            color: theme.colors.primary[500],
            fontWeight: 'normal',
        },
        indicator: {
            position: 'absolute',
            top: 0,
            height: '100%',
            backgroundColor: theme.colors.primary[500],
            borderRadius: 100,
        },
    });

    return (
        <View style={styles.container}>
            <View
                onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
                style={styles.tabsContainer}
            >
                <View style={styles.tabsInner}>
                    {tabs.map((tab) => (
                        <Pressable
                            key={tab.id}
                            style={styles.tabItem}
                            onPress={() => handleTabPress(tab.id)}
                            disabled={isAnimating}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    activeTab === tab.id ? styles.activeTabText : styles.inactiveTabText,
                                    { opacity: isAnimating ? 0.7 : 1 }
                                ]}
                            >
                                {tab.title}
                            </Text>
                        </Pressable>
                    ))}

                    <Animated.View
                        style={[
                            styles.indicator,
                            {
                                left: indicatorAnim,
                                width: indicatorStyle.width,
                            }
                        ]}
                    />
                </View>
            </View>
        </View>
    );
};

export default React.memo(Tabs);