import React, { useState } from 'react';
import {
    View,
    ScrollView,
    StyleSheet,
    Pressable,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import Header from '../../components/common/Header/Header';
import DropdownComponent from '../../components/common/DropdownComponent/DropdownComponent';
import CustomInput from '../../components/common/CustomInput/CustomInput';
import { categories, subCategories } from '../../components/common/Modals/IssueCategoryData';
import MultiSelectDropdown from '../../components/common/DropdownComponent/MultiSelectDropdown';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MetroScreens, MetroStackNavigationProp, MetroStackRouteProp } from '../../navigation/metro/MetroStack';
import Toast from 'react-native-toast-message';
import { useMutateRaiseMetroTicketIssue } from '../../services/apis/metro/issue/hooks';
import { CustomText } from '../../components/common/Text/CustomText';
import { Button } from '../../components/common/Button/Button';
import { Checkbox } from '../../components/common/Checkbox/Checkbox';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { consoleFunc } from '../../utils/consoleFunc';

const RaiseIssueScreen = () => {
    const { theme } = useTheme();
    const { replace } = useNavigation<MetroStackNavigationProp>();
    const { params: { transaction_id, orders } } = useRoute<MetroStackRouteProp<MetroScreens.RaiseIssue>>();

    const [selectedOrders, setSelectedOrders] = useState<{
        transaction_id: string;
        startStation: string;
        destinationStation: string;
    }[]>([]);
    const [differentIssues, setDifferentIssues] = useState(false);
    const [ticketIssues, setTicketIssues] = useState<Record<string, any>>({});
    const { mutateAsync: raiseIssue, isPending: raiseIsuueLoading } = useMutateRaiseMetroTicketIssue(data => {
        if (data.status === "success") {
            replace(MetroScreens.IssueDetails, { transaction_id: transaction_id });
        }
    });

    consoleFunc('orders', orders);

    const onChangeOrder = (val: string) => {
        const index = selectedOrders.findIndex(order => order.transaction_id === val);
        if (index === -1) {
            const find = orders.find(o => o.transaction_id === val);
            if (!find) {
                Toast.show({
                    type: "error",
                    text1: "Order not found",
                });
            } else {
                setSelectedOrders(selectedOrders => {
                    const updatedOrders = [
                        ...selectedOrders,
                        {
                            transaction_id: find.transaction_id,
                            startStation: find.startStation,
                            destinationStation: find.destinationStation,
                        },
                    ];
                    setTicketIssues(prev => ({
                        ...prev,
                        [find.transaction_id]: {
                            category: null,
                            subCategory: null,
                            subject: '',
                            detailedDescription: '',
                        },
                    }));
                    return updatedOrders;
                });
            }
        } else {
            setSelectedOrders(selectedOrders => {
                const updatedOrders = selectedOrders.filter((_, idx) => idx !== index);
                const updatedIssues = { ...ticketIssues };
                delete updatedIssues[val];
                setTicketIssues(updatedIssues);
                return updatedOrders;
            });
        }
    };

    const handleFieldChange = (ticketId: string, field: string, value: any) => {
        setTicketIssues(prev => ({
            ...prev,
            [ticketId]: {
                ...prev[ticketId],
                [field]: value,
            },
        }));
    };

    const handleSubmit = () => {
        let ordersData;

        if (!differentIssues) {
            // Apply the same values to all tickets
            const baseIssue = ticketIssues[selectedOrders[0].transaction_id] || {};
            ordersData = selectedOrders.map(order => ({
                transaction_id: order.transaction_id,
                category: baseIssue.category || '',
                sub_category: baseIssue.subCategory || '',
                short_desc: baseIssue.subject || '',
                long_desc: baseIssue.detailedDescription || '',
            }));
        } else {
            // Use individual values for each ticket
            ordersData = selectedOrders.map(order => ({
                transaction_id: order.transaction_id,
                category: ticketIssues[order.transaction_id]?.category || '',
                sub_category: ticketIssues[order.transaction_id]?.subCategory || '',
                short_desc: ticketIssues[order.transaction_id]?.subject || '',
                long_desc: ticketIssues[order.transaction_id]?.detailedDescription || '',
            }));
        }

        // Call the API
        raiseIssue({
            transaction_id: transaction_id,
            orders: ordersData,
        });
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Header showBackButton showHomeButton={false} title="Raise an Issue" />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0} // Adjust this based on your header height
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                >
                    <View style={styles.contentContainer}>
                        <View>
                            {/* Tickets dropdown */}
                            <View style={styles.formControl}>
                                <CustomText variant="labelMedium" style={styles.label}>Select Tickets</CustomText>
                                <MultiSelectDropdown
                                    data={orders.map(item => ({
                                        label: `${item.startStation} - ${item.destinationStation}`,
                                        value: item.transaction_id
                                    }))}
                                    placeholder="Select ticket"
                                    selectedLabels={selectedOrders.map(item => `${item.startStation} - ${item.destinationStation}`)}
                                    selectedValues={selectedOrders.map(item => item.transaction_id)}
                                    onValueChange={onChangeOrder}
                                />
                            </View>

                            {/* Checkbox for different issues */}
                            {selectedOrders.length > 1 && (
                                <View style={[styles.checkboxRow, !differentIssues && { marginBottom: mvs(16) }]}>
                                    <Checkbox
                                        value={differentIssues}
                                        onValueChange={setDifferentIssues}
                                    // size={ms(18)}
                                    />
                                    <CustomText variant="labelMedium" style={styles.checkboxLabel}>
                                        Different issues with each ticket
                                    </CustomText>
                                </View>
                            )}

                            {/* Dynamic fields for tickets */}
                            {(!selectedOrders || !differentIssues) && selectedOrders.length === 0 && (
                                <View key={selectedOrders[0]?.transaction_id}>
                                    <View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Category</CustomText>
                                            <DropdownComponent
                                                data={categories}
                                                enableSearch={false}
                                                value={ticketIssues[selectedOrders[0]?.transaction_id]?.category}
                                                placeholder="Category"
                                                onChange={item => handleFieldChange(selectedOrders[0]?.transaction_id, 'category', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subcategory</CustomText>
                                            <DropdownComponent
                                                data={(subCategories[ticketIssues[selectedOrders[0]?.transaction_id]?.category] || []).map((sub: any) => ({
                                                    label: sub.value,
                                                    value: sub.key,
                                                }))}
                                                value={ticketIssues[selectedOrders[0]?.transaction_id]?.subCategory}
                                                placeholder="SubCategory"
                                                enableSearch={false}
                                                isDisabled={true}
                                                onChange={item => handleFieldChange(selectedOrders[0]?.transaction_id, 'subCategory', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subject</CustomText>
                                            <CustomInput
                                                name={`subject-${selectedOrders[0]?.transaction_id}`}
                                                type="text"
                                                placeholder="Subject"
                                                floatingLabel={false}
                                                value={ticketIssues[selectedOrders[0]?.transaction_id]?.subject}
                                                onChange={value => handleFieldChange(selectedOrders[0]?.transaction_id, 'subject', value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Description</CustomText>
                                            <CustomInput
                                                name={`description-${selectedOrders[0]?.transaction_id}`}
                                                type="textarea"
                                                placeholder="Detailed Description"
                                                floatingLabel={false}
                                                value={ticketIssues[selectedOrders[0]?.transaction_id]?.detailedDescription}
                                                onChange={value => handleFieldChange(selectedOrders[0]?.transaction_id, 'detailedDescription', value)}
                                            />
                                        </View>
                                    </View>
                                </View>
                            )}

                            {(selectedOrders.length === 1 || !differentIssues) && selectedOrders.length > 0 && (
                                <View key={selectedOrders[0].transaction_id}>
                                    <View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Category</CustomText>
                                            <DropdownComponent
                                                data={categories}
                                                enableSearch={false}
                                                value={ticketIssues[selectedOrders[0].transaction_id]?.category}
                                                placeholder="Category"
                                                onChange={item => handleFieldChange(selectedOrders[0].transaction_id, 'category', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subcategory</CustomText>
                                            <DropdownComponent
                                                data={(subCategories[ticketIssues[selectedOrders[0].transaction_id]?.category] || []).map((sub: any) => ({
                                                    label: sub.value,
                                                    value: sub.key,
                                                }))}
                                                value={ticketIssues[selectedOrders[0].transaction_id]?.subCategory}
                                                placeholder="SubCategory"
                                                enableSearch={false}
                                                isDisabled={!ticketIssues[selectedOrders[0].transaction_id]?.category}
                                                onChange={item => handleFieldChange(selectedOrders[0].transaction_id, 'subCategory', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subject</CustomText>
                                            <CustomInput
                                                name={`subject-${selectedOrders[0].transaction_id}`}
                                                type="text"
                                                placeholder="Subject"
                                                floatingLabel={false}
                                                value={ticketIssues[selectedOrders[0].transaction_id]?.subject}
                                                onChange={value => handleFieldChange(selectedOrders[0].transaction_id, 'subject', value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Description</CustomText>
                                            <CustomInput
                                                name={`description-${selectedOrders[0].transaction_id}`}
                                                type="textarea"
                                                placeholder="Detailed Description"
                                                floatingLabel={false}
                                                value={ticketIssues[selectedOrders[0].transaction_id]?.detailedDescription}
                                                onChange={value => handleFieldChange(selectedOrders[0].transaction_id, 'detailedDescription', value)}
                                            />
                                        </View>
                                    </View>
                                </View>
                            )}

                            {/* Render fields for each ticket if "Different issues" is checked */}
                            {differentIssues && selectedOrders.length > 1 && selectedOrders.map(order => (
                                <View key={order.transaction_id}>
                                    <View style={[styles.divider, { backgroundColor: theme.colors.borderLight }]} />
                                    <View >
                                        <CustomText variant="labelMedium" style={styles.orderTitle}>
                                            {`${order.startStation} - ${order.destinationStation}`}
                                        </CustomText>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Category</CustomText>
                                            <DropdownComponent
                                                data={categories}
                                                value={ticketIssues[order.transaction_id]?.category}
                                                placeholder="Category"
                                                enableSearch={false}
                                                onChange={item => handleFieldChange(order.transaction_id, 'category', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subcategory</CustomText>
                                            <DropdownComponent
                                                data={(subCategories[ticketIssues[order.transaction_id]?.category] || []).map((sub: any) => ({
                                                    label: sub.value,
                                                    value: sub.key,
                                                }))}
                                                value={ticketIssues[order.transaction_id]?.subCategory}
                                                placeholder="SubCategory"
                                                enableSearch={false}
                                                isDisabled={!ticketIssues[order.transaction_id]?.category}
                                                onChange={item => handleFieldChange(order.transaction_id, 'subCategory', item.value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Subject</CustomText>
                                            <CustomInput
                                                name={`subject-${order.transaction_id}`}
                                                type="text"
                                                placeholder="Subject"
                                                floatingLabel={false}
                                                value={ticketIssues[order.transaction_id]?.subject}
                                                onChange={value => handleFieldChange(order.transaction_id, 'subject', value)}
                                            />
                                        </View>
                                        <View style={styles.formControl}>
                                            <CustomText variant="labelMedium" style={styles.label}>Description</CustomText>
                                            <CustomInput
                                                name={`description-${order.transaction_id}`}
                                                type="textarea"
                                                placeholder="Detailed Description"
                                                floatingLabel={false}
                                                value={ticketIssues[order.transaction_id]?.detailedDescription}
                                                onChange={value => handleFieldChange(order.transaction_id, 'detailedDescription', value)}
                                            />
                                        </View>
                                    </View>
                                </View>
                            ))}

                        </View>

                        {/* Submit button */}
                        <Button
                            variant="primary"
                            style={styles.submitButton}
                            onPress={handleSubmit}
                            loading={raiseIsuueLoading}
                            loadingText="Raising..."
                        >
                            Submit
                        </Button>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    contentContainer: {
        flex: 1,
        padding: ms(20),
        justifyContent: 'space-between'
    },
    formControl: {
        marginBottom: mvs(16),
        gap: mvs(4),
    },
    label: {
        fontWeight: 'bold',
        marginBottom: mvs(4)
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(8),
    },
    checkboxLabel: {
        flex: 1,
    },
    divider: {
        height: 1,
        marginVertical: mvs(16),
    },
    orderTitle: {
        fontWeight: 'bold',
        textDecorationLine: 'underline',
        marginBottom: mvs(16)
    },
    submitButton: {
        marginTop: mvs(16),
        height: mvs(50),
    },
});

export default RaiseIssueScreen;