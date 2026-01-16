import React, { useEffect, useState } from 'react';
import {
    View,
    StyleSheet,
    Modal,
    Pressable
} from 'react-native';
import RightArrowIcon from '../../../assets/icons/RightArrowIcon';
import { formatDateWithTime } from '../../../utils/formatDate';
import { GestureHandlerRootView, PanGestureHandler } from 'react-native-gesture-handler';
import { useCurrentLocation } from '../../../hooks/useCurrentLocation';
import { CustomText } from '../../../components/common/Text/CustomText';
import Badge from '../Badge/Badge';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import EmptyState from '../EmptyState/EmptyState';
import QrCode from './QrCode';

interface QRCodeGeneratorProps {
    qrCodeToken: string;
    passengerNumber: number;
    startStation: string;
    destinationStation: string;
    ticketId: string;
    validTill: string;
    issuedOn: string;
    status: string;
    showStations: boolean;
    isCancelled: boolean;
    isSingle?: boolean;
    line?: string;
    lineColors: string[];
}

const QRCodeGenerator: React.FC<QRCodeGeneratorProps> = ({
    qrCodeToken,
    ticketId,
    passengerNumber,
    startStation,
    destinationStation,
    validTill,
    issuedOn,
    status,
    showStations,
    isCancelled,
    isSingle = false,
    line,
    lineColors
}) => {
    const { theme } = useTheme();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const location = useCurrentLocation();
    const [dynamicBlock, setDynamicBlock] = useState("");

    const generateDynamicBlock = () => {
        const currentTimeInSeconds = Math.floor(Date.now() / 1000);
        const hexTime = currentTimeInSeconds.toString(16);
        const lat = location.latitude ?? 12.993003;
        const long = location.longitude ?? 77.557500;
        return `{${hexTime}||${lat}|${long}|}`;
    };

    useEffect(() => {
        if (line === "bmrcl") {
            setDynamicBlock(generateDynamicBlock());
            const interval = setInterval(() => {
                setDynamicBlock(generateDynamicBlock());
            }, 30000);
            return () => clearInterval(interval);
        }
    }, [location.latitude, location.longitude]);

    const handleSwipeDown = (event: any) => {
        const { translationY } = event.nativeEvent;
        if (translationY > 150) {
            setIsModalOpen(false);
        }
    };

    return (
        <View style={styles.container}>
            {/* Conditionally fade the QR code if cancelled */}
            <View style={[styles.qrContainer, { opacity: isCancelled ? 0.3 : 1 }]}>
                {(qrCodeToken || showStations) && (
                    <View style={[styles.passengerBadge, {
                        backgroundColor: theme.colors.primary[100],
                        borderColor: theme.colors.primary[500]
                    }]}>
                        <CustomText variant="body1" style={[styles.passengerText, { color: theme.colors.primary[800] }]}>
                            Passenger {passengerNumber}
                        </CustomText>
                    </View>
                )}
                {showStations && (
                    <View style={styles.stationContainer}>
                        <CustomText variant="body2" style={styles.stationText}>
                            {startStation}
                        </CustomText>
                        <View style={styles.arrowIcon}>
                            <RightArrowIcon size={ms(20)} color={theme.colors.text} />
                        </View>
                        <CustomText variant="body2" style={styles.stationText}>
                            {destinationStation}
                        </CustomText>
                    </View>
                )}

                {qrCodeToken ? (
                    <>
                        <Pressable
                            disabled={isCancelled}
                            onPress={() => setIsModalOpen(true)}
                        >
                            <View style={[styles.webviewContainer, { backgroundColor: theme.colors.white }]}>
                                <QrCode
                                    isCancelled={isCancelled}
                                    qrCodeToken={qrCodeToken}
                                    dynamicBlock={dynamicBlock}
                                    line={line}
                                    key={`webview-${dynamicBlock}`}
                                />
                            </View>
                        </Pressable>

                        <View style={styles.iconContainer}>
                            {lineColors?.map((lineColor, index) => (
                                <View key={`lineColor-${index}`} style={styles.iconWrapper}>
                                    {/* First dot - full color */}
                                    {index === 0 && (
                                        <View style={[styles.dot, { backgroundColor: lineColor }]} />
                                    )}

                                    {/* Middle dots - half previous, half current color */}
                                    {index > 0 && index < lineColors.length && (
                                        <View style={styles.halfDotContainer}>
                                            <View style={[styles.halfDot, {
                                                backgroundColor: lineColors[index - 1],
                                                borderTopLeftRadius: ms(6),
                                                borderBottomLeftRadius: ms(6)
                                            }]} />
                                            <View style={[styles.halfDot, {
                                                backgroundColor: lineColor,
                                                borderTopRightRadius: ms(6),
                                                borderBottomRightRadius: ms(6)
                                            }]} />
                                        </View>
                                    )}

                                    {/* Lines between dots */}
                                    {index < lineColors.length && (
                                        <View style={[
                                            styles.line,
                                            { backgroundColor: lineColor }
                                        ]} />
                                    )}

                                    {/* Last dot - full color */}
                                    {index === lineColors.length - 1 && (
                                        <View style={[styles.dot, { backgroundColor: lineColor }]} />
                                    )}
                                </View>
                            ))}
                        </View>

                        <View style={styles.statusContainer}>
                            <CustomText variant="body2">Status: </CustomText>
                            <Badge
                                text={status}
                                variant={status === 'CLAIMED' ? 'success' : 'error'}
                            />
                        </View>
                        <CustomText variant="body2" style={styles.ticketId}>
                            Ticket Id: {ticketId || "NA"}
                        </CustomText>
                        <CustomText variant="caption" style={styles.dateText}>
                            Issue On: {issuedOn ? formatDateWithTime(issuedOn) : "NA"}
                        </CustomText>
                        <CustomText variant="caption" style={[styles.dateText, { color: theme.colors.amber[500] }]}>
                            Valid Till: {validTill ? formatDateWithTime(validTill) : "NA"}
                        </CustomText>
                    </>
                ) : (
                    <View style={styles.noTicketContainer}>
                        <EmptyState
                            image={require('../../../assets/images/Error.png')}
                            title="Something went wrong"
                            imageWidth={270}
                            imageHeight={200}
                            variant='noPadding'
                        />
                    </View>
                )}
            </View>

            {/* Conditionally render "Cancelled" badge */}
            {isCancelled && (
                <View style={[
                    styles.cancelledBadge,
                    {
                        backgroundColor: theme.colors.error[500],
                        top: isSingle ? '32%' : '32%',
                        left: isSingle ? '23%' : '36%'
                    }
                ]}>
                    <CustomText variant="body2" style={styles.cancelledText}>
                        Cancelled
                    </CustomText>
                </View>
            )}

            <Modal
                visible={isModalOpen}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsModalOpen(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: theme.colors.backdrop }]}>
                        <Pressable
                            style={styles.closeButton}
                            onPress={() => setIsModalOpen(false)}
                        >
                            <CustomText style={styles.closeButtonText}>×</CustomText>
                        </Pressable>
                        <GestureHandlerRootView>
                            <PanGestureHandler onGestureEvent={handleSwipeDown}>
                                <View style={styles.modalWebviewContainer}>
                                    <QrCode
                                        isCancelled={isCancelled}
                                        qrCodeToken={qrCodeToken}
                                        line={line}
                                        dynamicBlock={dynamicBlock}
                                    />
                                </View>
                            </PanGestureHandler>
                        </GestureHandlerRootView>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    qrContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    passengerBadge: {
        paddingHorizontal: ms(12),
        paddingVertical: mvs(4),
        borderWidth: 1,
        borderRadius: ms(16),
        marginBottom: mvs(8),
    },
    passengerText: {
        fontWeight: '600',
    },
    stationContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '90%',
        marginVertical: mvs(4),
    },
    stationText: {
        textAlign: 'center',
        fontWeight: 'bold',
    },
    arrowIcon: {
        marginHorizontal: ms(2),
        transform: 'rotate(90deg)',
    },
    iconContainer: {
        width: ms(200),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: mvs(8),
    },
    iconWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    halfDotContainer: {
        width: ms(12),
        height: ms(12),
        flexDirection: 'row',
    },
    halfDot: {
        width: '50%',
        height: '100%',
    },
    dot: {
        width: ms(12),
        height: ms(12),
        borderRadius: ms(6),
    },
    line: {
        height: ms(3),
        flexGrow: 1
    },
    webviewContainer: {
        width: ms(200),
        height: mvs(200),
        paddingHorizontal: ms(4),
    },
    webview: {
        flex: 1,
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: mvs(12),
    },
    ticketId: {
        marginVertical: mvs(12),
    },
    dateText: {
        marginBottom: mvs(4),
        fontWeight: 'bold',
    },
    noTicketContainer: {
        marginVertical: mvs(20),
    },
    noTicketText: {
        textAlign: 'center',
    },
    cancelledBadge: {
        position: 'absolute',
        borderRadius: ms(6),
        paddingHorizontal: ms(16),
        paddingVertical: mvs(8),
        // transform: [{ translateX: -ms(25) }, { translateY: -mvs(25) }],
        zIndex: 1,
    },
    cancelledText: {
        color: 'white',
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalContent: {
        height: '50%',
        width: '90%',
        borderRadius: ms(8),
        overflow: 'hidden',
    },
    closeButton: {
        position: 'absolute',
        right: ms(12),
        top: ms(12),
        zIndex: 1,
    },
    closeButtonText: {
        fontSize: ms(24),
        color: 'black',
    },
    modalWebviewContainer: {
        height: '100%',
        justifyContent: 'center',
    },
    modalWebview: {
        flex: 1,
    },
});

export default QRCodeGenerator;