import React, { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import EmptyState from "../../components/common/EmptyState/EmptyState";
import { useGetOrders } from "../../services/ride/allOrders/hooks";
import RideHistoryCard from "./component/RideHistoryCard";

type HistoryScreenProps = {
  onPressCard: (data: string) => void;
  onPressBookARide: () => void;
};

const HistoryScreen = (props: HistoryScreenProps) => {
  const {
    mutate,
    fetchNextPage,
    refreshOrders,
    loading,
    isFetchingMore,
    isRefreshing,
    data,
    hasMore,
  } = useGetOrders();

  useEffect(() => {
    mutate();
  }, []);


  const handleLoadMore = () => {
    if (!isFetchingMore && hasMore) {
      fetchNextPage();
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item: any) => item._id}
        ListEmptyComponent={
          !loading && (
          <EmptyState
          onPressBookARide={props.onPressBookARide}
            title="No Rides"
          />
          )
        }
        renderItem={({ item }) => (
          <RideHistoryCard
            item={item}
            onPressCard={() => props.onPressCard(item._id)}
            onPressBookARide={props.onPressBookARide}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 18 }} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.2}
        ListFooterComponent={
          isFetchingMore ? (
            <View style={{ paddingVertical: 16 }}>
              <ActivityIndicator size="small" color="#008ECC" />
            </View>
          ) : null
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => refreshOrders()}
          />
        }
      />
    </View>
  );
};

export default HistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "#196AAB30",
    paddingHorizontal: 12,
    height: 45,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 4,
    color: "#686868",
  },
  filterBtn: {
    borderColor: "#008ECC",
    borderWidth: 1,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#008ECC",
  },
});
