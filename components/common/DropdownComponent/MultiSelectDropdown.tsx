import React, { useState, useEffect } from 'react';
import { View, Modal, Pressable, FlatList, StyleSheet } from 'react-native';
import { CustomText } from '../../../components/common/Text/CustomText';
import { Checkbox } from '../../../components/common/Checkbox/Checkbox';
import { Button } from '../../../components/common/Button/Button';
import ChevronDownIcon from '../../../assets/icons/ChevronDownIcon';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';

interface Option {
    label: string;
    value: string;
}

interface MultiSelectDropdownProps {
    data: Option[];
    placeholder: string;
    selectedLabels: string[];
    selectedValues: string[];
    onValueChange: (value: string) => void;
    disabled?: boolean;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
    data,
    placeholder,
    selectedLabels,
    selectedValues,
    onValueChange,
    disabled = false
}) => {
    const { theme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (data.length === 1) {
            const onlyOption = data[0];
            if (!selectedValues.includes(onlyOption.value)) {
                onValueChange(onlyOption.value);
            }
        }
    }, [data, selectedValues, onValueChange]);

    return (
        <View>
            <Pressable
                onPress={() => !disabled && setIsOpen(true)}
                disabled={disabled || data.length === 1}
            >
                <View style={[
                    styles.dropdownContainer,
                    {
                        borderColor: disabled ? theme.colors.gray[200] : theme.colors.borderDark,
                        backgroundColor: disabled ? theme.colors.disabled : theme.colors.background
                    }
                ]}>
                    <CustomText
                        variant="body1"
                        style={[
                            styles.dropdownText,
                            {
                                color: disabled ? theme.colors.textTertiary :
                                    selectedLabels.length ? theme.colors.text : theme.colors.textTertiary
                            }
                        ]}
                    >
                        {selectedLabels.length
                            ? selectedLabels.join(', ')
                            : data.length === 1
                                ? data[0].label
                                : placeholder}
                    </CustomText>
                    {data.length > 1 && !disabled && (
                        <ChevronDownIcon size={ms(16)} color={theme.colors.textTertiary} />
                    )}
                </View>
            </Pressable>

            {data.length > 1 && (
                <Modal
                    visible={isOpen}
                    transparent={true}
                    animationType="fade"
                    onRequestClose={() => setIsOpen(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={[
                            styles.modalContent,
                            { backgroundColor: theme.colors.backdrop, shadowColor: theme.colors.shadow }
                        ]}>
                            <CustomText variant="labelLarge" style={styles.modalTitle}>
                                Select Options
                            </CustomText>
                            <FlatList
                                data={data}
                                keyExtractor={(item) => item.value}
                                renderItem={({ item }) => (
                                    <Pressable style={styles.checkboxItem} onPress={() => onValueChange(item.value)}>
                                        <Checkbox
                                            value={selectedValues.includes(item.value)}
                                            onValueChange={() => onValueChange(item.value)}
                                            size={ms(18)}
                                            disabled={disabled}
                                        />
                                        <CustomText variant="body1" style={styles.checkboxLabel}>
                                            {item.label}
                                        </CustomText>
                                    </Pressable>
                                )}
                                contentContainerStyle={styles.listContent}
                            />
                            <Button
                                variant="primary"
                                style={styles.confirmButton}
                                onPress={() => setIsOpen(false)}
                            >
                                Confirm
                            </Button>
                        </View>
                    </View>
                </Modal>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    dropdownContainer: {
        borderWidth: 1,
        borderRadius: ms(8),
        paddingVertical: mvs(12),
        paddingLeft: ms(12),
        paddingRight: ms(8),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: mvs(48),
    },
    dropdownText: {
        flex: 1,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    modalContent: {
        width: '90%',
        maxHeight: '70%',
        borderRadius: ms(12),
        padding: ms(16),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: ms(4),
        elevation: 5,
    },
    modalTitle: {
        fontWeight: 'bold',
        marginBottom: mvs(16),
    },
    listContent: {
        paddingBottom: mvs(8),
    },
    checkboxItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: mvs(8),
    },
    checkboxLabel: {
        flex: 1,
        marginLeft: ms(8),
    },
    confirmButton: {
        height: mvs(50),
        marginTop: mvs(16),
    },
});

export default MultiSelectDropdown;