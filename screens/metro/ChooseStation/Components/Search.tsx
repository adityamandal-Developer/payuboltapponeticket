import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../../../../theme/ThemeProvider';
import { useChooseStationContext } from '../ChooseStationContext';
import BackIcon from '../../../../assets/icons/BackIcon';
import { useNavigation } from '@react-navigation/native';
import { ms, mvs } from 'react-native-size-matters';
import { Input } from '../../../../components/common/Input/Input';
import CloseIcon from '../../../../assets/icons/CloseIcon';

const Search = () => {
    const { theme } = useTheme();
    const { search, setSearch } = useChooseStationContext();
    const { goBack } = useNavigation();
    const inputRef = useRef<any>(null);

    useEffect(() => {
        setTimeout(() => {
            if (inputRef.current) {
                inputRef.current.focus();
            }
        }, 100);
    }, []);

    return (
        <View style={[styles.container]}>
            <Input
                variant='filled'
                ref={inputRef}
                placeholder="Search"
                value={search}
                onChangeText={setSearch}
                leftIcon={
                    <Pressable
                        onPress={goBack}
                        style={({ pressed }) => [
                            styles.backButton,
                            {
                                backgroundColor: pressed ? theme.colors.backdrop : 'transparent',
                                borderRadius: ms(100),
                            }
                        ]}
                    >
                        <BackIcon color={theme.colors.text} />
                    </Pressable>
                }
                rightIcon={search.length > 0 && (
                    <Pressable
                        onPress={() => setSearch('')}
                        style={({ pressed }) => ({
                            opacity: pressed ? 0.6 : 1
                        })}
                    >
                        <CloseIcon size={ms(24)} color={theme.colors.text} />
                    </Pressable>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: mvs(12),
        marginHorizontal: ms(12)
    },
    backButton: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default Search;