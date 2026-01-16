import React, { useState } from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';
import ReasonSelectionSheet from './ReasonSelectionSheet';
import ConfirmationDialog from './ConfirmationDialog';

// This is the list of options you'll pass to the component
const CANCELLATION_REASONS = [
    'Selected wrong picked location',
    'Selected wrong drop location',
    'Booked by mistake',
    'Selected different service/vehicle',
    'Taking too long to confirm the ride',
    'Got a ride else where',
    'Others',
];

const CancelPage = () => {
    const [flowStep, setFlowStep] = useState<'reason' | 'confirm'>('reason');
    const [selectedReason, setSelectedReason] = useState<string | null>(null);
    const handleContinue = () => {
        if (selectedReason) {
            setFlowStep('confirm');
        }
    };
    const handleGoBack = () => {
        setFlowStep('reason');
    };
    const handleCloseFlow = () => {
        console.log("Closing the cancellation flow.");
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.sheetContainer}>
                {flowStep === 'reason' && (
                    <ReasonSelectionSheet
                        reasons={CANCELLATION_REASONS}
                        selectedReason={selectedReason}
                        onSelectReason={setSelectedReason}
                        onContinue={handleContinue}
                        onBack={handleCloseFlow}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    sheetContainer: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
        elevation: 16,
    },
});

export default CancelPage;