import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, TextStyle, ViewStyle, TextInput } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { useTheme } from '../../../theme/ThemeProvider';

interface DropdownComponentProps {
  isOpen?: boolean;
  data: any[];
  value: any | null;
  enableLabelAnimation?: boolean; // New prop to enable/disable label animation
  enableSearch?: boolean; // New prop to enable/disable search functionality
  placeholder?: string;
  searchPlaceholder?: string;
  maxHeight?: number;
  dropdownStyle?: ViewStyle;
  placeholderStyle?: TextStyle;
  selectedTextStyle?: TextStyle;
  iconStyle?: any;
  inputSearchStyle?: TextStyle;
  containerStyle?: TextStyle;
  itemTextStyle?: TextStyle;
  onChange: (item: any) => void;
  isDisabled?: boolean;
}

const DropdownComponent: React.FC<DropdownComponentProps> = ({
  isOpen = false,
  data,
  value,
  enableLabelAnimation = true,
  enableSearch = true,
  placeholder = '',
  searchPlaceholder = 'Search...',
  maxHeight = 300,
  dropdownStyle,
  placeholderStyle,
  selectedTextStyle,
  iconStyle,
  inputSearchStyle,
  containerStyle,
  itemTextStyle,
  onChange,
  isDisabled,
}) => {
  const { theme } = useTheme();
  const [isFocus, setIsFocus] = useState(isOpen);
  const dropdownRef = useRef<any>(null);
  const [search, setSearch] = useState('');

  const getLabelField = () => data[0]?.label ? 'label' : 'name';
  const getValueField = () => data[0]?.value ? 'value' : 'name';
  // const searchInputRef = useRef<TextInput>(null);

  // const filteredStations = data.filter(st => {
  //   if (st.name.toLowerCase().trim().includes(search.toLowerCase().trim())) {
  //     return true;
  //   } else {
  //     return false;
  //   }
  // });

  useEffect(() => {
    if (enableSearch && isFocus) {
      setTimeout(() => {
        // searchInputRef.current?.focus();
      }, 500);
    }
  }, [isFocus, enableSearch]);

  useEffect(() => {
    if (isOpen) {
      dropdownRef.current?.open();
      setIsFocus(true);
    } else {
      dropdownRef.current?.close();
      setIsFocus(false);
    }
  }, [isOpen]);

  const styles = StyleSheet.create({
    container: {
      position: 'relative',
    },
    dropdown: {
      height: 50,
      // borderColor: '#a1a1aa', // NativeBase input border color when not focused
      borderColor: theme.colors.borderDark, // NativeBase input border color when not focused
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 8,
      color: theme.colors.text,
    },
    label: {
      position: 'absolute',
      // backgroundColor: '#FFF',
      backgroundColor: theme.colors.background,
      left: 18,
      bottom: 40,
      zIndex: 999,
      paddingHorizontal: 4,
      fontSize: 14,
      color: theme.colors.gray[500], // NativeBase default label color
    },
    placeholderStyle: {
      fontSize: 14,
      paddingLeft: 4,
      color: theme.colors.textTertiary, // NativeBase default placeholder color
    },
    selectedTextStyle: {
      fontSize: 14,
      paddingLeft: 6,
      color: theme.colors.text, // NativeBase input text color
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
    inputSearchStyle: {
      height: 45,
      borderRadius: 8,
      fontSize: 14,
      color: theme.colors.text, // Text color for search input
    },
    containerStyle: {
      backgroundColor: theme.colors.backdrop,
      borderRadius: 8,
      shadowOpacity: 1,
      elevation: 8,
    },
    itemTextStyle: {
      color: theme.colors.text,
      fontSize: 14
    },
  });

  return (
    <View style={[styles.container, containerStyle]}>
      <Dropdown
        style={[
          styles.dropdown,
          dropdownStyle,
          isFocus && { borderColor: theme.colors.primary[500] },
          isDisabled && { borderColor: theme.colors.gray[200], backgroundColor: theme.colors.disabled }
        ]}
        ref={dropdownRef}

        labelField={getLabelField()}
        valueField={getValueField()}

        placeholderStyle={[styles.placeholderStyle, placeholderStyle]}
        selectedTextStyle={[styles.selectedTextStyle, selectedTextStyle]}
        inputSearchStyle={[styles.inputSearchStyle, inputSearchStyle]}
        iconStyle={[styles.iconStyle, iconStyle]}
        containerStyle={[styles.containerStyle, containerStyle]}
        itemTextStyle={[styles.itemTextStyle, itemTextStyle]}
        showsVerticalScrollIndicator
        data={data}
        search={enableSearch}
        maxHeight={maxHeight}
        // labelField="name"
        // valueField="name"
        placeholder={
          enableLabelAnimation ? (!isFocus ? placeholder : '...') : placeholder
        }
        value={value}
        disable={isDisabled}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item: any) => {
          setIsFocus(false);
          onChange(item);
          setSearch('');
        }}
        renderInputSearch={(searchProps) => (
          <TextInput
            value={search}
            onChangeText={val => setSearch(val)}
            placeholder={searchPlaceholder}
            // ref={searchInputRef}
            {...searchProps}
            style={[styles.inputSearchStyle, inputSearchStyle]}
          />
        )}
      />
    </View>
  );
};

export default DropdownComponent;
