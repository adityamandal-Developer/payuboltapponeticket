import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { ms, mvs } from 'react-native-size-matters';
import { CustomText } from '../Text/CustomText';
import { useFetchLoggedInUser } from '../../../services/apis/auth/hooks';
import { useFetchCurrectCity } from '../../../services/apis/city/hooks';

const PoweredBy = () => {
    const { data: currentCity } = useFetchCurrectCity({});

    const styles = StyleSheet.create({

        poweredByContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            // backgroundColor: 'black',
        }
    });
    return (
        <View style={styles.poweredByContainer}>
            <CustomText variant="body2" style={{ fontSize: 11 }}>Powered by</CustomText>
            <Image
                source={require("../../../assets/images/short-logo.png")}
                alt='ondc-logo'
                style={{ width: 35, height: 30 }}
                resizeMode="contain"
            />
            <CustomText variant="body2" style={{ fontSize: 11 }}>enabled by</CustomText>
            <Image
                source={require("../../../assets/images/ondc_network_vertical.png")}
                alt='ondc-logo'
                style={{ width: 45, height: 30 }}
                resizeMode="contain"
            />
            {currentCity?.cityCode === 'std:022' && (
                <>
                    <CustomText variant="body2" style={{ fontSize: 11 }}>& supported by </CustomText>

                    <Image
                        source={require("../../../assets/images/mumbai_metro_line_1_logo.png")}
                        alt='MITRA-logo'
                        style={{ width: 35, height: 30 }}
                        resizeMode="contain"
                    />
                    {/* <CustomText variant="body2" style={{ marginRight: ms(4), fontSize: 11 }}>&</CustomText>
                    <Image
                        source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Logo_of_Mumbai_Metro_Line_1.png' }}
                        alt='mumbai-metro-logo'
                        style={{ width: 35, height: 30 }}
                        resizeMode="contain"
                    /> */}
                </>
            )}
        </View>
    );
};

export default PoweredBy;