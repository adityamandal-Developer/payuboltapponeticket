import React, { useState, useEffect } from 'react';
import {
    View,
    ScrollView,
    Pressable,
    StyleSheet,
    LayoutAnimation,
    Platform,
    UIManager
} from 'react-native';
import { useTheme } from '../../../theme/ThemeProvider';
import Header from '../../../components/common/Header/Header';
import { ms, mvs } from 'react-native-size-matters';
import SearchIcon from '../../../assets/icons/SearchIcon';
import ChevronDownIcon from '../../../assets/icons/ChevronDownIcon';
import ChevronUpIcon from '../../../assets/icons/ChevronUpIcon';
import HelpIcon from '../../../assets/icons/HelpIcon';
import { CategoryButton } from './Components/CategoryButton';
import { Input } from '../../../components/common/Input/Input';
import { CustomText } from '../../../components/common/Text/CustomText';
import { useFaqCategories, useAllFaqs } from '../../../services/apis/faq/hooks';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQScreen = () => {
    const { theme } = useTheme();
    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    const { data: categoriesData } = useFaqCategories();
    const categories = categoriesData?.data?.items || [];

    const queryPayload: { categoryId?: string; search?: string } = {
        search: debouncedSearch,
    };

    if (selectedCategory !== 'all') {
        const catId = categories.find(cat => cat.slug === selectedCategory)?._id;
        if (catId) queryPayload.categoryId = catId;
    }

    const { data: faqsData, isLoading } = useAllFaqs(queryPayload);

    const faqs = faqsData?.data?.items || [];

    // console.log("categories ", categoriesData)
    // console.log("faq ", faqsData)

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 500); // 500ms debounce

        return () => clearTimeout(handler); // cleanup on change
    }, [searchQuery]);

    const toggleItem = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const styles = StyleSheet.create({
        container: { flex: 1, backgroundColor: theme.colors.background },
        contentContainer: { paddingBottom: mvs(20) },
        headerContainer: {
            paddingHorizontal: ms(theme.spacing.m),
            paddingTop: mvs(theme.spacing.m),
            paddingBottom: mvs(theme.spacing.s),
        },
        title: { color: theme.colors.primary[500], marginBottom: mvs(theme.spacing.xs) },
        subtitle: { color: theme.colors.textSecondary, marginBottom: mvs(theme.spacing.l) },
        searchContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.colors.background,
            borderRadius: ms(10),
            borderWidth: 1,
            borderColor: theme.colors.borderLight,
            paddingHorizontal: ms(theme.spacing.m),
            marginBottom: mvs(theme.spacing.m),
            height: mvs(48),
        },
        categoryScroll: { marginBottom: mvs(theme.spacing.s), paddingVertical: mvs(theme.spacing.xs) },
        faqItem: {
            borderRadius: 8,
            backgroundColor: theme.colors.background,
            shadowColor: theme.colors.shadow,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: 2,
            marginBottom: mvs(theme.spacing.s),
        },
        faqHeader: { padding: ms(theme.spacing.m), flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
        faqQuestion: { flex: 1, fontWeight: '500', color: theme.colors.text },
        faqAnswer: {
            paddingLeft: ms(theme.spacing.m),
            paddingRight: ms(theme.spacing.m),
            paddingBottom: mvs(theme.spacing.m),
            borderLeftWidth: 2,
            borderLeftColor: theme.colors.primary[500],
            marginLeft: ms(theme.spacing.s),
        },
        answerText: { color: theme.colors.textSecondary },
        emptyState: { alignItems: 'center', marginTop: mvs(theme.spacing.xl) },
    });

    return (
        <View style={styles.container}>
            <Header showHomeButton={false} />
            <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.headerContainer}>
                    <CustomText variant='heading1' style={styles.title}>Metro Ticket Help</CustomText>
                    <CustomText variant='body1' style={styles.subtitle}>Get answers about booking, tickets, and more</CustomText>

                    <Input
                        placeholder="Search help articles..."
                        placeholderTextColor={theme.colors.textTertiary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        leftIcon={<SearchIcon size={ms(18)} color={theme.colors.textTertiary} />}
                    />

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={{ paddingHorizontal: ms(theme.spacing.xs) }}>
                        <CategoryButton
                            key="all"
                            label="All Topics"
                            isActive={selectedCategory === 'all'}
                            onPress={() => setSelectedCategory('all')}
                        />
                        {categories.map(cat => (
                            <CategoryButton
                                key={cat.slug}
                                label={cat.name}
                                isActive={selectedCategory === cat.slug}
                                onPress={() => setSelectedCategory(cat.slug)}
                            />
                        ))}
                    </ScrollView>
                </View>

                <View style={{ paddingHorizontal: ms(theme.spacing.m) }}>
                    {faqs.map(faq => (
                        <View key={faq._id} style={styles.faqItem}>
                            <Pressable
                                onPress={() => toggleItem(faq._id)}
                                style={styles.faqHeader}
                                android_ripple={{ color: theme.colors.surfaceVariant }}
                            >
                                <CustomText variant='body1' style={styles.faqQuestion}>{faq.question}</CustomText>
                                {expandedItems[faq._id] ? (
                                    <ChevronUpIcon size={ms(18)} color={theme.colors.text} />
                                ) : (
                                    <ChevronDownIcon size={ms(18)} color={theme.colors.text} />
                                )}
                            </Pressable>

                            {expandedItems[faq._id] && (
                                <View style={styles.faqAnswer}>
                                    <CustomText variant='body2' style={styles.answerText}>{faq.answer}</CustomText>
                                </View>
                            )}
                        </View>
                    ))}
                </View>

                {faqs.length === 0 && !isLoading && (
                    <View style={styles.emptyState}>
                        <HelpIcon size={ms(60)} color={theme.colors.textTertiary} />
                        <CustomText variant='body1' style={{ color: theme.colors.textSecondary, marginTop: mvs(theme.spacing.s) }}>
                            No help articles found
                        </CustomText>
                        <CustomText variant='body2' style={{ color: theme.colors.textTertiary, marginTop: mvs(theme.spacing.xs) }}>
                            Try different search terms or categories
                        </CustomText>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

export default FAQScreen;
