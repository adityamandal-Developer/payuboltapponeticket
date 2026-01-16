import React, { memo, useCallback, useMemo } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  Platform,
  Pressable,
} from "react-native";
import { moderateScale, moderateVerticalScale } from "react-native-size-matters";

import { useGetNotifications } from "../../../../services/apis/metro/notification/hooks";
import { CustomText } from "../../../../components/common/Text/CustomText";
import Loader from "../../../../components/common/Loaders/Loader";
import { formatDateWithTime } from "../../../../utils/formatDate";
import FooterComponentFlatlist from "../../../../components/common/Loaders/FooterComponentFlatList";

const COLORS = {
  screenBg: "#F6F7FB",
  cardBg: "#FFFFFF",
  textPrimary: "#121826",
  textSecondary: "#6B7280",
  border: "#E8EAF2",
  chipBg: "#EEF2FF",
  chipText: "#3730A3",
};

type NotificationItemType = {
  _id: string;
  type?: string;
  title?: string;
  body?: string;
  createdAt?: string;
};

const getTypeMeta = (type?: string) => {
  const t = (type || "Notification").toLowerCase();

  if (t.includes("success")) return { accent: "#22C55E", chipBg: "#DCFCE7", chipText: "#166534" };
  if (t.includes("refund")) return { accent: "#F59E0B", chipBg: "#FEF3C7", chipText: "#92400E" };
  if (t.includes("refund") || t.includes("failed")) return { accent: "#EF4444", chipBg: "#FEE2E2", chipText: "#991B1B" };
  if (t.includes("info")) return { accent: "#3B82F6", chipBg: "#DBEAFE", chipText: "#1D4ED8" };

  return { accent: "#6366F1", chipBg: COLORS.chipBg, chipText: COLORS.chipText };
};

const NotificationCard = memo(({ item }: { item: NotificationItemType }) => {
  const meta = getTypeMeta(item?.type);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.99 }], opacity: 0.98 },
      ]}
      android_ripple={{ color: "rgba(0,0,0,0.04)" }}
      // onPress={() => { /* navigate / open details if needed */ }}
    >
      {/* Left accent */}
      <View style={[styles.accent, { backgroundColor: meta.accent }]} />

      <View style={styles.cardContent}>
        <View style={styles.topRow}>
          <View style={[styles.chip, { backgroundColor: meta.chipBg }]}>
            <CustomText
              variant="labelSmall"
              style={[styles.chipText, { color: meta.chipText }]}
            >
              {item?.type || "Notification"}
            </CustomText>
          </View>

          <CustomText variant="labelSmall" style={styles.timeText}>
            {item?.createdAt ? formatDateWithTime(item.createdAt) : ""}
          </CustomText>
        </View>

        {!!item?.title && (
          <CustomText
            variant="labelLarge"
            style={styles.title}
          >
            {item.title}
          </CustomText>
        )}

        {!!item?.body && (
          <CustomText
            variant="labelMedium"
            style={styles.body}
          >
            {item.body}
          </CustomText>
        )}
      </View>
    </Pressable>
  );
});

const EmptyState = () => (
  <View style={styles.emptyWrap}>
    <View style={styles.emptyIcon}>
      <CustomText variant="labelLarge">🔔</CustomText>
    </View>
    <CustomText variant="labelLarge" style={styles.emptyTitle}>
      No notifications
    </CustomText>
    <CustomText variant="labelMedium" style={styles.emptySub}>
      You’re all caught up. Pull to refresh anytime.
    </CustomText>
  </View>
);

const NotificationSection = () => {
  const {
    data: notificationData,
    isPending: notificationDataLoading,
    fetchNextPage,
    isFetchingNextPage,
    isRefetching,
    refetch,
    // hasNextPage, // if your hook exposes this, use it below to guard onEndReached
  } = useGetNotifications({});

  const notificationDataList: NotificationItemType[] = useMemo(() => {
    return (
      notificationData?.pages
        ?.map((page: any) => page?.notifications || [])
        ?.flat() || []
    );
  }, [notificationData]);

  const onEndReached = useCallback(() => {
    if (isFetchingNextPage) return;
    fetchNextPage?.();
  }, [fetchNextPage, isFetchingNextPage]);

  const renderItem = useCallback(
    ({ item }: { item: NotificationItemType }) => <NotificationCard item={item} />,
    []
  );

  if (notificationDataLoading) {
    return (
      <View style={styles.screen}>
        <View style={styles.headerRow}>
          <CustomText variant="labelLarge" style={styles.headerTitle}>
            Notifications
          </CustomText>
        </View>
        <Loader />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.headerRow}>
        <CustomText variant="labelLarge" style={styles.headerTitle}>
          Notifications
        </CustomText>

        <CustomText variant="labelSmall" style={styles.headerCount}>
          {notificationDataList.length > 0 ? `${notificationDataList.length} total` : ""}
        </CustomText>
      </View>

      <FlatList
        data={notificationDataList}
        keyExtractor={(item, index) => item?._id ?? `${item?.createdAt ?? "n"}-${index}`}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          notificationDataList.length === 0 && { flex: 1 },
        ]}
        ListEmptyComponent={<EmptyState />}
        ItemSeparatorComponent={() => <View style={{ height: moderateVerticalScale(10) }} />}
        onEndReachedThreshold={0.25}
        onEndReached={onEndReached}
        ListFooterComponent={
          <FooterComponentFlatlist isFetchingNextPage={isFetchingNextPage} />
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={COLORS.textSecondary}
            colors={[COLORS.textSecondary]}
          />
        }
        initialNumToRender={10}
        windowSize={7}
        removeClippedSubviews={Platform.OS === "android"}
      />
    </View>
  );
};

export default NotificationSection;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: moderateVerticalScale(12),
    backgroundColor: COLORS.screenBg,
    paddingHorizontal: moderateScale(14),
    paddingTop: moderateVerticalScale(10),
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: moderateVerticalScale(10),
  },
  headerTitle: {
    color: COLORS.textPrimary,
  },
  headerCount: {
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingBottom: moderateVerticalScale(16),
  },

  card: {
    flexDirection: "row",
    backgroundColor: COLORS.cardBg,
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: Platform.OS === "android" ? "hidden" : "visible",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 2,
      },
    }),
  },
  accent: {
    width: moderateScale(5),
  },
  cardContent: {
    flex: 1,
    paddingVertical: moderateVerticalScale(12),
    paddingHorizontal: moderateScale(12),
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: moderateVerticalScale(8),
  },
  chip: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateVerticalScale(4),
    borderRadius: moderateScale(999),
  },
  chipText: {
    includeFontPadding: false,
  },
  timeText: {
    color: COLORS.textSecondary,
  },
  title: {
    color: COLORS.textPrimary,
    marginBottom: moderateVerticalScale(4),
  },
  body: {
    color: COLORS.textSecondary,
    lineHeight: moderateScale(18),
  },

  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: moderateScale(18),
  },
  emptyIcon: {
    width: moderateScale(52),
    height: moderateScale(52),
    borderRadius: moderateScale(16),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF2FF",
    marginBottom: moderateVerticalScale(10),
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    marginBottom: moderateVerticalScale(4),
  },
  emptySub: {
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
