import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppButton from '../AppButton';
import ScreenHeader from '../ScreenHeader';

type ConfirmationDialogProps = {
    message: string;
    onConfirm: () => void;
    onGoBack: () => void;
};


const ConfirmationDialog = ({
    message,
    onConfirm,
    onGoBack,
}: ConfirmationDialogProps) => {
    return (
        <View>
            <ScreenHeader
                title="Sure you want to cancel?"
                onBackPress={onGoBack}
            />
            <Text style={styles.message}>{message}</Text>
            <View style={styles.buttonContainer}>
                <AppButton
                    title="Back"
                    onPress={onGoBack}
                    variant="primary"
                    style={{ flex: 3 }}
                />
                <AppButton
                    title="Cancel ride"
                    onPress={onConfirm}
                    variant="cancel"
                    style={{ flex: 1.5 }}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },

    title: { fontSize: 20, fontWeight: '600', color: '#111' },
    message: { fontSize: 16, color: '#333', lineHeight: 24, marginBottom: 24, textAlign: 'center' },
    buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },

});

export default ConfirmationDialog;