import React from 'react';
import AppButton from '../AppButton';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import ScreenHeader from '../ScreenHeader';

type ReasonSelectionSheetProps = {
    reasons: string[];
    selectedReason: string | null;
    onSelectReason: (reason: string) => void;
    onContinue: () => void;
    onBack: () => void;
};

// A simple back arrow icon. Replace with your own icon component.

const ReasonSelectionSheet = ({
    reasons,
    selectedReason,
    onSelectReason,
    onContinue,
    onBack,
}: ReasonSelectionSheetProps) => {
    const isContinueDisabled = selectedReason === null;

    return (
        <View>
            <ScreenHeader
                title="Why do you want to cancel?"
            // onBackPress={onBack}
            />
            <FlatList
                data={reasons}
                keyExtractor={(item) => item}
                renderItem={({ item }) => {
                    const isSelected = selectedReason === item;
                    return (
                        <TouchableOpacity style={styles.reasonRow} onPress={() => onSelectReason(item)
                        }>
                            <Text style={styles.reasonText}> {item} </Text>
                            <View style={[styles.radioOuter, isSelected && { borderColor: '#00ADEF' }]}>
                                {isSelected && <View style={styles.radioInner} />}
                            </View>
                        </TouchableOpacity>
                    );
                }}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
            <AppButton
                title="Continue"
                variant="primary"
                onPress={onContinue}
                disabled={isContinueDisabled}
            />
        </View>
    );
};

const styles = StyleSheet.create({

    title: { fontSize: 20, fontWeight: '600', color: '#111' },
    reasonRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
    reasonText: { fontSize: 16, color: '#333' },
    radioOuter: { height: 24, width: 24, borderRadius: 12, borderWidth: 2, borderColor: '#7C7C7C', alignItems: 'center', justifyContent: 'center' },
    radioInner: { height: 12, width: 12, borderRadius: 6, backgroundColor: '#00ADEF' },
    separator: { height: 1, backgroundColor: '#F3F4F6' },
});

export default ReasonSelectionSheet;