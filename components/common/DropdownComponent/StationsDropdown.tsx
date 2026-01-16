import React, { useState, useEffect, useRef } from "react";
import {
    StyleSheet,
    View,
    TextInput,
    FlatList,
    Text,
    TouchableOpacity,
    Keyboard,
} from "react-native";
// import { ChevronDownIcon, Pressable } from "native-base";
import { Portal } from "react-native-portalize";
import { useFocusEffect } from "@react-navigation/native";
import { consoleFunc } from "../../../utils/consoleFunc";
import ChevronDownIcon from "../../../assets/icons/ChevronDownIcon";
import { ms } from "react-native-size-matters";

interface Props {
    data: any[];
    value: string;
    placeholder?: string;
    onChange: (item: any) => void;
    isDisabled?: boolean;
}

const StationsDropdown = ({
    data,
    value,
    placeholder = "Search...",
    onChange,
    isDisabled = false,
}: Props) => {
    // consoleFunc("stations", data)
    const [search, setSearch] = useState(value);
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [inputLayout, setInputLayout] = useState({ x: 0, y: 0, width: 0, height: 0 });

    const inputRef = useRef<any>(null);

    useEffect(() => {
        setSearch(value);
    }, [value]);

    // Close dropdown when screen loses focus
    useFocusEffect(
        React.useCallback(() => {
            return () => {
                setIsDropdownVisible(false);
            };
        }, [])
    );

    const filteredStations = data.filter((st) =>
        st.name.toLowerCase().trim().includes(search.toLowerCase().trim())
    );

    const handleSelect = (item: any) => {
        Keyboard.dismiss();
        onChange(item);
        setSearch(item.name);
        setIsDropdownVisible(false);
    };

    const handleInputChange = (text: string) => {
        setSearch(text);
        setIsDropdownVisible(true);

        if (text.trim() === "") {
            onChange(null);
        }
    };

    const handleLayout = () => {
        if (inputRef.current) {
            setTimeout(() => {
                inputRef.current.measureInWindow((x: number, y: number, width: number, height: number) => {
                    setInputLayout({ x, y, width, height });
                });
            }, 30); // Small delay to ensure layout stability
        }
    };


    useEffect(() => {
        const handleKeyboardShow = () => handleLayout();
        const handleKeyboardHide = () => handleLayout();

        const showListener = Keyboard.addListener("keyboardDidShow", handleKeyboardShow);
        const hideListener = Keyboard.addListener("keyboardDidHide", handleKeyboardHide);

        return () => {
            showListener.remove();
            hideListener.remove();
        };
    }, [isDropdownVisible]);

    return (
        <View style={styles.container}>
            <View
                style={styles.inputWrapper}
                onLayout={handleLayout}
            >
                <TextInput
                    ref={inputRef}
                    style={[
                        styles.searchInput,
                        isDisabled && {
                            backgroundColor: "#f4f4f5",
                            borderColor: "#ddd",
                        },
                    ]}
                    value={search}
                    placeholder={placeholder}
                    placeholderTextColor="#a3a3a3"
                    onChangeText={handleInputChange}
                    editable={!isDisabled}
                    onFocus={() => setIsDropdownVisible(true)}
                // onPress={() => setIsDropdownVisible(!isDropdownVisible)}
                />
                <ChevronDownIcon
                    size={ms(24)}
                    color="#a1a1a1"
                // style={styles.icon}
                // onPress={() => setIsDropdownVisible(!isDropdownVisible)}
                />
            </View>

            {isDropdownVisible && (
                <Portal>
                    <View
                        style={[
                            styles.dropdownContainer,
                            {
                                position: "absolute",
                                top: inputLayout.y + inputLayout.height,
                                left: inputLayout.x,
                                width: inputLayout.width,
                            },
                        ]}
                    >
                        <FlatList
                            data={filteredStations}
                            keyExtractor={(item, index) =>
                                item?.id?.toString() || index.toString()
                            }
                            keyboardShouldPersistTaps="handled"
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.dropdownItem}
                                    onPress={() => handleSelect(item)}
                                >
                                    {/* <Pressable style={styles.dropdownItem} borderLeftColor={item.color ? item.color : "#000"} onPress={() => handleSelect(item)}> */}
                                    <Text style={styles.itemText}>{item.name}</Text>
                                    {/* </Pressable> */}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Portal>
            )}
        </View>
    );
};

export default StationsDropdown;

const styles = StyleSheet.create({
    container: {
        width: "100%",
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        // backgroundColor: "#000",
    },
    searchInput: {
        flex: 1,
        height: 50,
        borderColor: "#a1a1aa",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 14,
        color: "#111827",
    },
    icon: {
        position: "absolute",
        right: 16,
    },
    dropdownContainer: {
        maxHeight: 300,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        zIndex: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    dropdownItem: {
        paddingHorizontal: 12,
        // paddingVertical: 14,
        paddingVertical: 16,
        // marginVertical: 1,
        // borderLeftWidth: 4,
        borderRadius: 3
    },
    itemText: {
        fontSize: 14,
        color: "#000",
    },
});
