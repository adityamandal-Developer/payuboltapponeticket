import React, { useState } from 'react';
import { View, StyleSheet, Modal, Pressable, TouchableOpacity } from 'react-native';
import { CustomText } from '../Text/CustomText';
import { Button } from '../Button/Button';
import DropdownComponent from '../DropdownComponent/DropdownComponent';
import { consoleFunc } from '../../../utils/consoleFunc';
import { useMutateHardCancelMetroTicket, useMutateSoftCancelMetroTicket } from '../../../services/apis/metro/cancelTicket/hooks';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import LottieView from 'lottie-react-native';
import CloseIcon from '../../../assets/icons/CloseIcon';

interface CancellationModalProps {
    isCancelModalVisible: boolean;
    setIsCancelModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
    setShowCancellationDetails: React.Dispatch<React.SetStateAction<any>>;
    transaction_id: string;
    onCancelSuccess?: () => void;
}

const CancellationModal: React.FC<CancellationModalProps> = ({
    isCancelModalVisible,
    setIsCancelModalVisible,
    setShowCancellationDetails,
    transaction_id,
    onCancelSuccess
}) => {
    const { theme } = useTheme();
    const [step, setStep] = useState(1);
    const [selectedReason, setSelectedReason] = useState(null);
    const [showHelperText, setShowHelperText] = useState(false);
    const [confirmCancelDetails, setConfirmCancelDetails] = useState({
        totalPrice: 0,
        cancellationCharges: 0,
        refundAmound: 0
    });

    const cancellationReasons = [
        { id: '1', name: 'Change of plans' },
        { id: '2', name: 'Incorrect details' },
        { id: '3', name: 'Found a better option' },
        { id: '4', name: 'Other' },
    ];

    const closeCancel = () => {
        setIsCancelModalVisible(false);
        setSelectedReason(null);
        setShowHelperText(false);
        setStep(1);
    };

    const { mutateAsync: hardCancel, isPending: hardCancelLoading } = useMutateHardCancelMetroTicket(data => {
        consoleFunc("on hard cancel data", data);
        if (data.status === 'success') {
            setStep(3);
            setShowCancellationDetails(true);
        } else {
            setIsCancelModalVisible(false);
        }
    });

    const { mutateAsync: softCancel, isPending: softCancelLoading } = useMutateSoftCancelMetroTicket(data => {
        consoleFunc("on soft cancel data", data);
        if (data.status === 'success') {
            setStep(2);
            setShowHelperText(false);
            setConfirmCancelDetails({
                totalPrice: data.result.totalPrice,
                cancellationCharges: data.result.cancellationCharges,
                refundAmound: data.result.totalPrice - data.result.cancellationCharges,
            });
        } else {
            setIsCancelModalVisible(false);
        }
    });

    const handleNextClick = () => {
        if (!selectedReason) {
            setShowHelperText(true);
        } else {
            softCancel({ transaction_id });
        }
    };

    const handleCancelTicket = () => {
        hardCancel({ transaction_id });
    };

    const styles = StyleSheet.create({
        modalOverlay: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
        modalContainer: {
            width: '90%',
            backgroundColor: theme.colors.background,
            borderRadius: ms(8),
            padding: ms(20),
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: ms(4),
            elevation: 5,
        },
        modalTitle: {
            fontWeight: 'bold',
            marginBottom: mvs(16),
        },
        modalSubtitle: {
            marginBottom: mvs(12),
        },
        modalText: {
            marginBottom: mvs(8),
        },
        errorText: {
            color: theme.colors.error[500],
            marginTop: mvs(8),
        },
        buttonRow: {
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginTop: mvs(20),
            gap: ms(8),
        },
        cancelButton: {
            borderColor: theme.colors.error[500],
            minWidth: ms(80),
        },
        nextButton: {
            backgroundColor: theme.colors.error[500],
            minWidth: ms(80),
        },
        backButton: {
            borderColor: theme.colors.error[500],
            minWidth: ms(80),
        },
        confirmButton: {
            backgroundColor: theme.colors.error[500],
            minWidth: ms(80),
        },
    });

    return (
        <Modal
            visible={isCancelModalVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={closeCancel}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                    {step === 3 ? (
                        <>
                            <TouchableOpacity
                                style={{ margin: ms(-8), alignSelf: 'flex-end' }}
                                onPress={() => {
                                    closeCancel();
                                    onCancelSuccess?.();  // ← we’ll add this prop to tell parent to refresh
                                }}
                            >
                                <CloseIcon color={theme.colors.text} />
                            </TouchableOpacity>
                            <View style={{
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}>
                                <LottieView
                                    source={require('../../../assets/images/completed.json')}
                                    autoPlay
                                    loop={false}
                                    style={{
                                        width: ms(80),
                                        height: mvs(80),
                                        marginTop: mvs(-8)
                                    }}
                                />
                                <CustomText variant="labelLarge" style={styles.modalTitle}>
                                    Ticket Cancelled Successfully
                                </CustomText>
                                <CustomText variant="body1" style={styles.modalText}>
                                    The refund will be processed to your account within 2–3 business days.
                                </CustomText>
                            </View>
                        </>
                    ) : step === 2 ? (
                        <>
                            <CustomText variant="labelLarge" style={styles.modalTitle}>
                                Cancellation Confirmation
                            </CustomText>
                            <CustomText variant="body1" style={styles.modalText}>
                                Cancellation Charges: ₹{confirmCancelDetails.cancellationCharges}
                            </CustomText>
                            <CustomText variant="body1" style={styles.modalText}>
                                Refund Amount: ₹{confirmCancelDetails.refundAmound}
                            </CustomText>
                            <CustomText variant="body1" style={styles.modalText}>
                                Are you sure you want to cancel this ticket?
                            </CustomText>
                            <View style={styles.buttonRow}>
                                <Button
                                    size='sm'
                                    variant="outlined"
                                    style={styles.backButton}
                                    textStyle={{ color: theme.colors.error[500] }}
                                    pressedStyle={{ backgroundColor: theme.colors.error[100] }}
                                    onPress={() => setStep(1)}
                                >
                                    Back
                                </Button>
                                <Button
                                    size='sm'
                                    variant="primary"
                                    style={styles.confirmButton}
                                    pressedStyle={{ backgroundColor: theme.colors.error[800] }}
                                    onPress={handleCancelTicket}
                                    loading={hardCancelLoading}
                                    loadingText="Processing..."
                                >
                                    Confirm
                                </Button>
                            </View>
                        </>
                    ) : (
                        <>
                            <CustomText variant="heading3" style={styles.modalTitle}>
                                Cancellation Reason
                            </CustomText>
                            <CustomText variant="body1" style={styles.modalSubtitle}>
                                Select a reason for cancellation:
                            </CustomText>
                            <DropdownComponent
                                data={cancellationReasons}
                                value={selectedReason}
                                placeholder="Choose reason"
                                enableSearch={false}
                                onChange={(item) => {
                                    setSelectedReason(item);
                                    setShowHelperText(false);
                                }}
                            />
                            {showHelperText && (
                                <CustomText variant="caption" style={styles.errorText}>
                                    Please select a reason for cancellation.
                                </CustomText>
                            )}
                            <View style={styles.buttonRow}>
                                <Button
                                    size='sm'
                                    variant="outlined"
                                    style={styles.cancelButton}
                                    textStyle={{ color: theme.colors.error[500] }}
                                    pressedStyle={{ backgroundColor: theme.colors.error[100] }}
                                    onPress={closeCancel}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    size='sm'
                                    variant="primary"
                                    style={styles.nextButton}
                                    pressedStyle={{ backgroundColor: theme.colors.error[800] }}
                                    onPress={handleNextClick}
                                    loading={softCancelLoading}
                                    loadingText="Processing..."
                                >
                                    Proceed
                                </Button>
                            </View>
                        </>
                    )}
                </View>
            </View>
        </Modal>
    );
};

export default CancellationModal;