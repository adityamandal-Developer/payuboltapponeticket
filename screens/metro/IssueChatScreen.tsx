import React, { useState, useRef, useEffect } from "react";
import {
    View,
    ScrollView,
    TextInput,
    StyleSheet,
    ActivityIndicator
} from "react-native";
import Header from "../../components/common/Header/Header";
import SendIcon from "../../assets/icons/SendIcon";
import { useRoute } from "@react-navigation/native";
import { MetroScreens, MetroStackRouteProp } from "../../navigation/metro/MetroStack";
import { useFetchGetChat, useMutateSendMessage } from "../../services/apis/metro/issue/hooks";
import Toast from "react-native-toast-message";
import FullScreenLoader from "../../components/common/Loaders/FullScreenLoader";
import { Button } from "../../components/common/Button/Button";
import { Input } from "../../components/common/Input/Input";
import { CustomText } from "../../components/common/Text/CustomText";
import { useTheme } from "../../theme/ThemeProvider";
import { ms, mvs } from "react-native-size-matters";

export default function IssueChatScreen() {
    const { theme } = useTheme();
    const { params: { issueId } } = useRoute<MetroStackRouteProp<MetroScreens.IssueChat>>();
    const [messages, setMessages] = useState<any>([]);
    const [newMessage, setNewMessage] = useState("");
    const scrollViewRef = useRef<ScrollView | null>(null);
    const inputRef = useRef<TextInput>(null);

    const { data: getMessages, isLoading, isError, refetch, isRefetching } = useFetchGetChat({ issueId });
    const { mutate: sendMessage } = useMutateSendMessage((data) => {
        if (data.status === 'success') {
            Toast.show({
                type: "success",
                text1: "Message sent successfully",
            });
        } else {
            Toast.show({
                type: "error",
                text1: "Failed to send message",
            });
        }
    });

    useEffect(() => {
        if (getMessages?.chat) {
            setMessages(getMessages.chat);
        }
    }, [getMessages]);

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const handleSend = () => {
        if (newMessage.trim()) {
            sendMessage({ issueId, message: newMessage.trim() });
            const newMsg = { message: newMessage.trim(), sender: "user" };
            setMessages((prev: any) => [...prev, newMsg]);
            setNewMessage("");
        }
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        chatContainer: {
            padding: ms(20),
            flex: 1,
        },
        messageContainer: {
            alignSelf: 'flex-start',
            maxWidth: '80%',
            marginBottom: mvs(12),
            padding: ms(12),
            borderRadius: ms(8),
        },
        userMessage: {
            alignSelf: 'flex-end',
            // backgroundColor: theme.colors.primary[100],
            backgroundColor: theme.colors.primary[600],
        },
        agentMessage: {
            // backgroundColor: theme.colors.gray[200],
            backgroundColor: theme.colors.coolGray[600],
        },
        inputContainer: {
            // maxHeight: mvs(70),
            marginBottom: mvs(-4),
            paddingHorizontal: ms(16),
            paddingTop: mvs(12),
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderTopWidth: 1,
            borderTopColor: theme.colors.borderLight,
        }
    });

    if (isLoading) {
        return <FullScreenLoader />;
    }

    if (isError) {
        return <CustomText>Error loading chat messages.</CustomText>;
    }

    return (
        <View style={styles.container}>
            <Header chatHeader={true} isRefetching={isRefetching} onRefresh={refetch} />

            <ScrollView
                ref={scrollViewRef}
                contentContainerStyle={styles.chatContainer}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
                {messages.map((msg: any, index: number) => (
                    msg && msg.message && msg.sender ? (
                        <View
                            key={msg._id || index}
                            style={[
                                styles.messageContainer,
                                msg.sender === "user" ? styles.userMessage : styles.agentMessage
                            ]}
                        >
                            <CustomText variant="body1" style={{ color: theme.colors.text2 }}>{msg.message}</CustomText>
                        </View>
                    ) : null
                ))}
            </ScrollView>

            <View style={styles.inputContainer}>
                <View style={{ flexGrow: 1, marginRight: ms(8) }}>
                    <Input
                        ref={inputRef}
                        placeholder="Type a message..."
                        value={newMessage}
                        onChangeText={setNewMessage}
                        variant="outlined"
                        onSubmitEditing={handleSend}
                    />
                </View>
                <Button
                    variant="primary"
                    size="md"
                    style={{ paddingHorizontal: ms(12) }}
                    onPress={handleSend}
                    children={<SendIcon color="white" />}
                />
            </View>
        </View>
    );
}