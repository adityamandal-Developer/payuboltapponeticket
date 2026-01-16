import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import LocationIcon from "../../../assets/icons/LocationIcon";
import { formatDateWithTime } from "../../../utils/formatDate";
import PickupIcon from "../../../assets/icons/PickupIcon";
import { DottedLine } from "../../../assets/icons/DottedLines";
import { SvgUri } from "react-native-svg";

interface RideHistoryCardProps {
    item: {
        _id: string;
        vehicleDetail: { category: string; variant: string };
        vehicleImage: string;
        tripDetail: { startlocation: { name: string }, endlocation: { name: string } };
        created_at: string;
        OrderStatus: string;
        faireDetail?: { estimatedFare?: string };
        finalAmountToPay?:string;
    };
    onPressCard: () => void;
    onPressBookARide: () => void
}

const RideHistoryCard: React.FC<RideHistoryCardProps> = ({ item, onPressCard, onPressBookARide }) => {
    const formattedDate = formatDateWithTime(item.created_at);

    const status = item.OrderStatus?.toLowerCase();
    const isActive = status === "active";
    const isCancelled = status === "cancelled";
    const isCompleted = status === "completed";

    const category =
        item?.vehicleDetail?.category?.toLowerCase() === "cab"
            ? `Cab ${item.vehicleDetail.variant}`
            : item?.vehicleDetail?.category?.charAt(0)?.toUpperCase() +
            item?.vehicleDetail?.category?.slice(1)?.toLowerCase();

    const fare = parseFloat(item?.finalAmountToPay || item.faireDetail?.estimatedFare || "0");

    return (
        <TouchableOpacity activeOpacity={0.8} onPress={() => {
            isActive ? (onPressBookARide && onPressBookARide()): (onPressCard && onPressCard());
            }}>
            <View style={styles.card}>
                {/* ===== Header Section ===== */}
                <View style={styles.header}>
                    <View style={styles.headerContent}>
                        <View style={{ width: 44, height: 44, marginRight: 8 }}>
                            <SvgUri
                                uri={item.vehicleImage}
                                width={44}
                                height={44}
                            />
                        </View>

                        <View style={styles.middleSection}>
                            <Text style={styles.vehicleName}>{category}</Text>
                            <Text style={styles.dateText}>{formattedDate}</Text>
                        </View>

                        <View style={styles.rightSection}>
                            <View
                                style={[
                                    styles.statusBadge,
                                    isActive
                                        ? { backgroundColor: "#FACC15" }
                                        : isCancelled
                                            ? { backgroundColor: "#FFEBEC" }
                                            : { backgroundColor: "#22C55E" },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusText,
                                        isActive
                                            ? { color: "#3A2F00" }
                                            : isCancelled
                                                ? { color: "#B4413A" }
                                                : { color: "#FFFFFF" },
                                    ]}
                                >
                                    {isActive ? "Active" : isCancelled ? "Cancelled" : isCompleted ? "Completed" : "NA"}
                                </Text>
                            </View>

                            <Text style={styles.fareText}>₹{fare === 0 ? 0 : fare.toFixed(2)}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.content}>
                    <View style={{ flexDirection: "column", paddingVertical: 22 }}>
                        <PickupIcon />
                        <DottedLine />
                        <LocationIcon size={24} color="#FF3B30" />
                    </View>
                    <View style={{ flexDirection: "column", gap: 12, paddingVertical: 20, flexShrink: 1 }}>
                        <Text style={styles.locationText} numberOfLines={2}>
                            {item.tripDetail.startlocation.name}
                        </Text>
                        <Text style={styles.locationText} numberOfLines={2}>
                            {item.tripDetail.endlocation.name}
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

export default RideHistoryCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E7E7E7",
        overflow: "hidden",
    },
    header: {
        backgroundColor: "#EBF2F8",
        borderBottomWidth: 1,
        borderBottomColor: "#E7E7E7",
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    vehicleIcon: {
        width: 44,
        height: 44,
        resizeMode: "contain",
        marginRight: 15,
    },
    middleSection: {
        flex: 1,
        justifyContent: "center",
    },
    vehicleName: {
        fontSize: 14,
        fontWeight: "500",
        color: "#000",
    },
    dateText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#7C7C7C",
        marginTop: 2,
    },
    rightSection: {
        alignItems: "flex-end",
        justifyContent: "center",
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
        marginBottom: 4,
    },
    statusText: {
        fontSize: 11,
        fontWeight: "600",
    },
    fareText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#000",
    },
    content: {
        flexDirection: "row",
        gap: 12,
        paddingHorizontal: 16,
    },
    locationText: {
        flex: 1,
        fontSize: 14,
        color: "#000",
        marginLeft: 8,
    },
    actionsRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#EDEDED",
    },
    actionButton: {
        flex: 1,
        paddingVertical: 16,
        alignItems: "center",
    },
    actionText: {
        color: "#00ADEF",
        fontWeight: "600",
        fontSize: 16,
    },
    divider: {
        width: 1,
        height: "100%",
        backgroundColor: "#EDEDED",
    }
});
