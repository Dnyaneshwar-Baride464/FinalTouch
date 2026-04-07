import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'


const GetStarted = () => {
    const Navigation = useNavigation()

    const BgImg = require('../Assets/getStartedImg.png')
    return (
        <View style={styles.container} >
            <View style={styles.BgImgWrapper}>
                <Image source={BgImg} style={styles.BgImg} />

                <View style={styles.ImgTxt}>
                    <Text style={styles.Txt}>
                        You want                 Authentic, here                      you go!
                    </Text>
                    <Text style={styles.findItTxt}>Find it here, buy it now!</Text>
                </View>

                <TouchableOpacity style={styles.getStarted} onPress={() => Navigation.navigate('MainTab')}>
                    <Text >
                        Get Started
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default GetStarted

const styles = StyleSheet.create({

    container: {
        flex: 1
    },

    ImgTxt: {
        position: 'absolute',
        marginTop: Margins.mostLargest,

    },

    Txt: {
        fontSize: Sizes.Xl,
        color: '#FFFFFF',
        textAlign: 'center'
    },

    findItTxt: {
        color: '#F2F2F2',
        marginLeft: Margins.smallerMargin,
        textAlign: 'center',
        alignItems: 'center',
        marginTop: Margins.smallestMargin,
        fontSize: Sizes.m

    },

    getStarted: {
        height: Sizes.XXXl,
        width: Sizes.largeTwSeN,
        borderRadius: 4,
        backgroundColor: Color.buttonColor,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: Margins.FourFourMargin,
        left: Margins.fiFive,


    }





})