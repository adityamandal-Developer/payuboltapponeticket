import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Modal,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/common/Header/Header';
import { useFetchGetMetroIssueDetails, useMutateCloseIssue } from '../../services/apis/metro/issue/hooks';
import { MetroScreens, MetroStackNavigationProp, MetroStackRouteProp } from '../../navigation/metro/MetroStack';
import ChatIcon from '../../assets/icons/ChatIcon';
import Badge from '../../components/common/Badge/Badge';
import { useTheme } from '../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { Button } from '../../components/common/Button/Button';
import { CustomText } from '../../components/common/Text/CustomText';

const IssueDetailsScreen = () => {
    const { theme } = useTheme();
    const { navigate } = useNavigation<MetroStackNavigationProp>();
    const [showIssueCloseModal, setShowIssueCloseModal] = useState(false);
    const { params: { transaction_id } } = useRoute<MetroStackRouteProp<MetroScreens.IssueDetails>>();

    const { data: issueDetails, isLoading: issueDetailsLoading } = useFetchGetMetroIssueDetails({ transaction_id });
    const { mutateAsync: closeIssue, isPending: closeIssueLoading } = useMutateCloseIssue(() => { });

    const handleCloseIssue = (rating: string) => {
        closeIssue({ transaction_id, rating });
        setShowIssueCloseModal(false);
    };

    const getStatusVariant = (status: string) => {
        switch (status) {
            case 'CLOSED': return 'success';
            case 'OPEN': return 'warning';
            case 'RESOLVED': return 'info';
            default: return 'primary';
        }
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.backdrop,
        },
        contentContainer: {
            padding: ms(theme.spacing.m),
        },
        issueCard: {
            marginVertical: mvs(12),
            padding: ms(12),
            backgroundColor: theme.colors.background,
            borderRadius: ms(8),
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        },
        title: {
            marginBottom: mvs(theme.spacing.s),
        },
        description: {
            marginBottom: mvs(12),
        },
        divider: {
            height: 1,
            backgroundColor: theme.colors.gray[300],
            marginVertical: mvs(theme.spacing.s),
        },
        sectionTitle: {
            fontWeight: '800',
            marginBottom: mvs(theme.spacing.xs),
        },
        row: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: mvs(theme.spacing.s),
        },
        stationRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: mvs(12),
        },
        stationText: {
            flex: 1,
            fontWeight: '800'
        },
        closeButtonText: {
            fontSize: ms(16),
            fontWeight: '500',
            color: theme.colors.white,
        },
        modalContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.7)',
        },
        modalContent: {
            width: '90%',
            borderRadius: ms(16),
            padding: ms(16),
            elevation: 10,
        },
        modalTitle: {
            fontWeight: 'bold',
            fontSize: ms(18),
            textAlign: 'center',
            marginBottom: mvs(24),
        },
        buttonRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: ms(10),
        },
        buttonText: {
            color: theme.colors.white,
            fontWeight: '500',
        },
    });

    const renderIssueItem = ({ item }: { item: any }) => (
        <View style={styles.issueCard}>
            <CustomText variant='heading2' style={styles.title}>{item.short_desc || 'N/A'}</CustomText>
            <CustomText variant='body1' style={styles.description}>
                {item.long_desc || 'No description available'}
            </CustomText>

            <View style={styles.divider} />

            <View>
                <CustomText variant='body1' style={styles.sectionTitle}>Response</CustomText>
                {item?.statusFlow?.map((item: any, index: number) => (
                    <CustomText key={index.toString()} variant='body2' style={styles.description}>
                        {`${item?.status} ${!!item?.description ? `- ${item?.description}` : ""}`}
                    </CustomText>
                ))}
            </View>

            <View style={styles.divider} />

            <View style={styles.stationRow}>
                <CustomText variant='body1' style={styles.stationText}>
                    {item.startStationName} - {item.destinationStationName}
                </CustomText>
                <Button
                    size='sm'
                    variant='text'
                    onPress={() => navigate(MetroScreens.IssueChat, { issueId: item.issueId })}
                >
                    <ChatIcon color={theme.colors.primary[500]} size={22} />
                </Button>
            </View>

            <View style={styles.row}>
                <CustomText variant='body1' style={{ fontWeight: '500' }}>Issue ID:</CustomText>
                <CustomText variant='body1'>{item.issue_id}</CustomText>
            </View>
            <View style={styles.row}>
                <CustomText variant='body1' style={{ fontWeight: '500' }}>Issue Category:</CustomText>
                <CustomText variant='body1'>{item.category?.label || 'N/A'}</CustomText>
            </View>
            <View style={{ ...styles.row, alignItems: 'flex-start' }}>
                <CustomText variant='body1' style={{ fontWeight: '500', flex: 1.5 }}>Issue Sub-category:</CustomText>
                <CustomText style={{ flex: 2, textAlign: 'right' }}>{item.sub_category.value || 'N/A'}</CustomText>
            </View>
            <View style={styles.row}>
                <CustomText variant='body1' style={{ fontWeight: '500' }}>Status:</CustomText>
                <Badge
                    text={item.status}
                    variant={getStatusVariant(item.status)}
                    size="md"
                />
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Header
                showBackButton
                showHomeButton={false}
                title="Issue Details"
            />

            <FlatList
                data={issueDetails?.issue || []}
                keyExtractor={(item, index) => `issue-${index}`}
                contentContainerStyle={styles.contentContainer}
                renderItem={renderIssueItem}
            />

            {(issueDetails?.issue?.filter((item: any) => item.status === "CLOSED")?.length !== issueDetails?.issue?.length) && (
                <Button
                    size='md'
                    onPress={() => setShowIssueCloseModal(true)}
                    disabled={closeIssueLoading || !issueDetails?.issue}
                    style={{ margin: ms(16) }}
                    textStyle={{ fontSize: ms(16) }}
                    children={'Close Issue'}
                />
            )}

            <Modal
                visible={showIssueCloseModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowIssueCloseModal(false)}
            >
                <View style={styles.modalContainer}>
                    <View style={[styles.modalContent, { backgroundColor: theme.colors.backdrop, shadowColor: theme.colors.shadow }]}>
                        <CustomText style={styles.modalTitle}>
                            Give the rating on your issue resolve process
                        </CustomText>
                        <View style={styles.buttonRow}>
                            <Button
                                size='sm'
                                style={{ flex: 1 }}
                                onPress={() => handleCloseIssue("THUMBS-UP")}
                            >
                                <Text style={styles.buttonText}>Great</Text>
                            </Button>
                            <Button
                                size='sm'
                                style={{ flex: 1, backgroundColor: theme.colors.error[500] }}
                                onPress={() => handleCloseIssue("THUMBS-DOWN")}
                            >
                                <Text style={styles.buttonText}>Average</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default IssueDetailsScreen;