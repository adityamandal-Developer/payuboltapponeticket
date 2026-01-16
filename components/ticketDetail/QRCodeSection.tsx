import React from 'react';
import Swiper from 'react-native-swiper';
import QRCodeGenerator from '../common/QRCodeGenerator/QRCodeGenerator';
import { View, Image, StyleSheet } from 'react-native';
import ChevronRightIcon from '../../assets/icons/ChevronRightIcon';
import ChevronLeftIcon from '../../assets/icons/ChevronLeftIcon';
import RightArrowIcon from '../../assets/icons/RightArrowIcon';
import { consoleFunc } from '../../utils/consoleFunc';
import { CustomText } from '../common/Text/CustomText';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import PoweredBy from '../common/PoweredBy/PoweredBy';
import EmptyState from '../common/EmptyState/EmptyState';

interface QRCodeSectionProps {
    tickets: {
        _id: string;
        transaction_id: string;
        startStation: string;
        destinationStation: string;
        qrCodeToken: string;
        validTill: string;
        status: string;
        ticketId: string;
        line: string | undefined;
        lineColors: string[];
    }[][];
    isMultipleProviders: boolean;
    issuedOn: string;
    status: string;
    startStation: string;
    destinationStation: string;
}

const QRCodeSection: React.FC<QRCodeSectionProps> = ({
    tickets,
    isMultipleProviders,
    issuedOn,
    status,
    startStation,
    destinationStation
}) => {
    const { theme } = useTheme();
    // consoleFunc("tickets", tickets);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background, shadowColor: theme.colors.shadow }]}>
            {/* from and to stations */}
            <View style={styles.stationContainer}>
                <CustomText variant="body1" style={styles.stationText}>
                    {startStation}
                </CustomText>
                <View style={styles.arrowIcon}>
                    <RightArrowIcon size={ms(20)} color={theme.colors.text} />
                </View>
                <CustomText variant="body1" style={styles.stationText}>
                    {destinationStation}
                </CustomText>
            </View>

            {tickets ? (
                <>
                    {tickets.length > 1 || isMultipleProviders ? (
                        <Swiper
                            showsPagination={true}
                            showsButtons
                            nextButton={<ChevronRightIcon size={ms(35)} color={theme.colors.primary[600]} />}
                            prevButton={<ChevronLeftIcon size={ms(35)} color={theme.colors.primary[600]} />}
                            loop={false}
                            dotColor="lightgray"
                            activeDotColor={theme.colors.primary[600]}
                            containerStyle={{
                                maxHeight: isMultipleProviders ? mvs(460) : mvs(420)
                            }}
                            paginationStyle={{ bottom: mvs(10) }}
                        >
                            {tickets?.map((element: any[], index: number) => (
                                element.map((ticket, index1) => (
                                    <QRCodeGenerator
                                        line={ticket.line}
                                        key={index1}
                                        qrCodeToken={ticket.qrCodeToken}
                                        ticketId={ticket.ticketId}
                                        startStation={ticket.startStation}
                                        destinationStation={ticket.destinationStation}
                                        validTill={ticket.validTill}
                                        issuedOn={issuedOn}
                                        status={ticket.status}
                                        passengerNumber={index + 1}
                                        showStations={isMultipleProviders}
                                        lineColors={ticket.lineColors}
                                        isCancelled={status === 'CANCELLED' || status === 'CANCEL_INITIATED'}
                                    />
                                ))
                            )).flat()}
                        </Swiper>
                    ) : (
                        <QRCodeGenerator
                            line={tickets[0]?.[0]?.line}
                            ticketId={tickets?.[0]?.[0]?.ticketId}
                            qrCodeToken={tickets[0]?.[0]?.qrCodeToken}
                            startStation={tickets[0]?.[0]?.startStation}
                            destinationStation={tickets[0]?.[0]?.destinationStation}
                            validTill={tickets[0]?.[0]?.validTill}
                            issuedOn={issuedOn}
                            status={tickets[0]?.[0]?.status}
                            passengerNumber={1}
                            showStations={isMultipleProviders}
                            isCancelled={status === 'CANCELLED' || status === 'CANCEL_INITIATED'}
                            isSingle={true}
                            lineColors={tickets[0]?.[0]?.lineColors}
                        />
                    )}
                    <PoweredBy />
                </>
            ) : (
                <EmptyState
                    image={require('../../assets/images/Error.png')}
                    title="Something went wrong"
                    imageWidth={270}
                    imageHeight={200}
                    variant='noPadding'
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: ms(12),
        borderRadius: ms(8),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: ms(4),
        elevation: 2,
        alignItems: 'center',
        gap: mvs(8),
    },
    stationContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '90%',
        marginVertical: mvs(8),
    },
    stationText: {
        flex: 1,
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: ms(16)
    },
    arrowIcon: {
        marginHorizontal: ms(2),
        transform: 'rotate(90deg)',
    },
});

export default QRCodeSection;