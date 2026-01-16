import React, { useMemo, useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { CustomText } from '../common/Text/CustomText';
import ChangeIcon from '../../assets/icons/ChangeIcon';
import { GetMetroTicketStatusApiResponse } from '../../services/apis/metro/status/types';
import { consoleFunc } from '../../utils/consoleFunc';
import WalkIcon from '../../assets/icons/WalkIcon';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import ChevronUpIcon from '../../assets/icons/ChevronUpIcon';
import ChevronDownIcon from '../../assets/icons/ChevronDownIcon';

interface RouteSectionProps {
    routes: GetMetroTicketStatusApiResponse["result"]['routes'];
}

const RouteSection: React.FC<RouteSectionProps> = ({ routes }: RouteSectionProps) => {
    const { theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    // Count the number of station objects (excluding instruction strings)
    const stationCount = useMemo(() => {
        const stationNames = new Set<string>();

        routes?.forEach(route => {
            if (typeof route === 'object' && route.station_name) {
                stationNames.add(route.station_name);
            }
        });

        return stationNames.size;
    }, [routes]);

    // Calculate line segments with counts
    const lineSegments = useMemo(() => {
        const segments: { startIndex: number, count: number, lineColor: string }[] = [];
        let currentColor = '';
        let currentCount = 0;
        let startIndex = 0;

        routes?.forEach((route, index) => {
            if (typeof route === 'object' && route.lineColor) {
                if (route.lineColor !== currentColor) {
                    if (currentCount > 0) {
                        segments.push({
                            startIndex,
                            count: currentCount,
                            lineColor: currentColor
                        });
                    }
                    currentColor = route.lineColor;
                    currentCount = 1;
                    startIndex = index;
                } else {
                    currentCount++;
                }
            }
        });

        // Push the last segment
        if (currentCount > 0) {
            segments.push({
                startIndex,
                count: currentCount,
                lineColor: currentColor
            });
        }

        return segments;
    }, [routes]);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background, shadowColor: theme.colors.shadow }]}>
            {/* Accordion Header */}
            <Pressable
                onPress={() => setIsOpen(!isOpen)}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <View style={styles.headerTextContainer}>
                        <CustomText variant="labelLarge" style={styles.headerText}>
                            Route Details
                        </CustomText>
                        <CustomText variant="body2" style={{ color: theme.colors.gray[500] }}>
                            ({stationCount} stations)
                        </CustomText>
                    </View>
                    {isOpen ? (
                        <ChevronUpIcon size={ms(20)} color={theme.colors.text} />
                    ) : (
                        <ChevronDownIcon size={ms(20)} color={theme.colors.text} />
                    )}
                </View>
            </Pressable>

            {/* Accordion Content */}
            {isOpen && (
                <View style={styles.content}>
                    {routes?.map((station, index) => {
                        // Check if this is the first station of a line segment
                        const segmentInfo = lineSegments.find(seg => seg.startIndex === index);

                        return (
                            <View key={index} style={styles.routeItem}>
                                {/* Dot/Icon */}
                                <View style={styles.iconContainer}>
                                    {(typeof station === 'string' || station.instructions) ? (
                                        typeof station === 'string' && station.toLowerCase().includes('exit') ? (
                                            <View style={styles.iconWrapper}>
                                                <WalkIcon color={theme.colors.text} size={ms(18)} />
                                            </View>
                                        ) : (
                                            <View style={styles.iconWrapper}>
                                                <ChangeIcon color={theme.colors.text} size={ms(18)} />
                                            </View>
                                        )
                                    ) : (
                                        <View style={[
                                            styles.dot,
                                            { backgroundColor: station.lineColor }
                                        ]} />
                                    )}

                                    {/* Line below each dot/icon, except the last one */}
                                    {index < routes.length - 1 && (
                                        <View
                                            style={[
                                                styles.line,
                                                {
                                                    backgroundColor: typeof station === 'object' ?
                                                        station?.lineColor :
                                                        theme.colors.gray[400]
                                                }
                                            ]}
                                        />
                                    )}
                                </View>

                                {/* Info box on the right */}
                                <View style={styles.infoContainer}>
                                    {typeof station === 'object' ? (
                                        <View style={styles.stationHeader}>
                                            <CustomText variant="body1" style={styles.stationName}>
                                                {station.station_name}
                                            </CustomText>
                                            {segmentInfo && (
                                                <CustomText variant="caption" style={{ color: theme.colors.gray[500] }}>
                                                    ({segmentInfo.count} stations)
                                                </CustomText>
                                            )}
                                        </View>
                                    ) : (
                                        <CustomText variant="body2" style={styles.instructionText}>
                                            {station}
                                        </CustomText>
                                    )}
                                    {typeof station === 'object' && (
                                        (typeof station === 'object' && station.instructions) ? (
                                            <CustomText variant="caption" style={styles.instructionText}>
                                                {station.instructions}
                                            </CustomText>
                                        ) : (
                                            <CustomText variant="caption" style={styles.instructionText}>
                                                {typeof station === 'object' && station.type}
                                            </CustomText>
                                        )
                                    )}
                                </View>
                            </View>
                        );
                    })}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: ms(16),
        borderRadius: ms(8),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: ms(4),
        elevation: 2,
        gap: 0,
    },
    header: {
        paddingBottom: mvs(8),
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    headerText: {
        fontWeight: 'bold',
    },
    content: {
        marginTop: mvs(16),
        // gap: mvs(16),
    },
    routeItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        // gap: ms(16),
    },
    iconContainer: {
        alignItems: 'center',
        width: ms(24),
    },
    iconWrapper: {
        marginRight: ms(-6),
        // marginVertical: mvs(4),
    },
    dot: {
        width: ms(8),
        height: ms(8),
        borderRadius: ms(4),
    },
    line: {
        borderRadius: ms(2),
        width: ms(3),
        flex: 1,
        // marginTop: mvs(4),
    },
    infoContainer: {
        flex: 1,
        paddingHorizontal: ms(8),
    },
    stationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
        marginTop: mvs(-6),
    },
    stationName: {
        fontWeight: '600',
    },
    instructionText: {
        marginBottom: mvs(16),
        fontStyle: 'italic',
    },
});

export default RouteSection;