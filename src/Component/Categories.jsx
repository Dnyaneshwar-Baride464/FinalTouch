import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'
const Categories = () => {
    const FirstImg = require('../Assets/ImageOne.png')
    const SecondImg = require('../Assets/ImageTwo.png')
    const ThirdImg = require('../Assets/ImageThree.png')
    const FourthImg = require('../Assets/ImageFour.png')
    const FifthImg = require('../Assets/ImageFive.png')
    const filterIcon = require('../Assets/filterIcon.png')
    const sortIcon = require('../Assets/sortIcon.png')
    return (
        <View>
            <View style={styles.Home}>
                <Text style={styles.heading}>All Featured</Text>

                <TouchableOpacity style={{ position: 'absolute', top: -13, right: 90, height: 24, width: 67, flexWrap: 'wrap', backgroundColor: '#FFFFFF', borderRadius: 6, elevation: 2 }}>
                    <Text>sort</Text>
                    <Image source={sortIcon} style={{ marginTop: 4, marginLeft: 16 }} />
                </TouchableOpacity>

                <TouchableOpacity style={{ position: 'absolute', top: -13, right: 10, height: 24, width: 61, flexWrap: 'wrap', backgroundColor: '#FFFFFF', borderRadius: 6, elevation: 2 }}>
                    <Text>filter</Text>

                    <Image source={filterIcon} style={{ marginTop: 4, marginLeft: 16 }} />
                </TouchableOpacity>
            </View>

            <View style={styles.categoryContainer}>
                <TouchableOpacity>
                    <Image source={FirstImg} />
                    <Text style={styles.categoryTxt}>Beauty</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                    <Image source={SecondImg} />
                    <Text style={styles.categoryTxt}>Fashion</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                    <Image source={ThirdImg} />
                    <Text style={styles.categoryTxt}>Kids</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                    <Image source={FourthImg} />
                    <Text style={styles.categoryTxt}>Mens</Text>
                </TouchableOpacity>

                <TouchableOpacity>
                    <Image source={FifthImg} />
                    <Text style={styles.categoryTxt}>Womens</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default Categories

const styles = StyleSheet.create({
    Home: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        marginTop: Margins.smallMarginTwenty,
        marginLeft: Margins.smallerOne,
        justifyContent: 'space-between',
        width: Sizes,
        height: Sizes.lm,
        marginRight: Margins.smallerOne


    },

    heading: {
        fontSize: Sizes.M,
        fontWeight: '600',
        color: '#000',
        position: 'absolute',
        top: Margins.thirtin

    },
    categoryContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        height: Sizes.ES,
        width: Sizes.largestS,
        marginTop: Margins.smallMarginTwenty,
        elevation: 2,
        marginLeft: Margins.smallest
    },

    categoryTxt: {
        marginLeft: Margins.verSmallMargin
    },
})