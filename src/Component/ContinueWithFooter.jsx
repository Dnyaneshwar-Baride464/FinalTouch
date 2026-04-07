import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'
const ContinueWithFooter = () => {
    const GoogleImg = require('../Assets/Buttons.png')
    const Navigation = useNavigation()
    return (

        <View style={styles.ContinueWithContainer}>
            <View style={styles.contnueWith}>
                <Text style={styles.ContinueWithTxt}>- OR Continue with -</Text>

                <View style={styles.footerButton}>
                    <Image source={GoogleImg} />
                </View>

                <View style={{ justifyContent: 'space-evenly', flexDirection: 'row', height: 17, width: '194', marginTop: 28 }}>
                    <Text style={{ fontSize: Sizes.m }}>Create an Account  </Text>

                    <TouchableOpacity onPress={() => Navigation.navigate('CreateAccount')}>
                    <Text style={styles.signUp}>SignUp</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </View>
    )
}

export default ContinueWithFooter

const styles = StyleSheet.create({
    ContinueWithContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        // height:136,
        // width:194
        marginTop: Margins.Large
    },

    contnueWith: {
        alignItems: 'center',
        justifyContent: 'center',
        height: Sizes.mm,
        width: Sizes.OTF,
        marginTop: Margins.Large
    },

    ContinueWithTxt: {
        textAlign: 'center'
    },
    footerButton: {
        marginTop: Margins.extraSmallMargin
    },
    signUp: {
        color: Color.buttonColor,
        textDecorationLine: 'underline'
    }
})