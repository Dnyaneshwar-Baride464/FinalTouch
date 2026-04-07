import { StyleSheet, TextInput, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Margins from '../styles/margin'
import Sizes from '../styles/Sizes'
import Padding from '../styles/Padding'
const SearchBar = ({ value, onChangeText }) => {

    const mike = require('../Assets/mike.png')

    return (
        <View style={styles.subContainer}>
            <TextInput
                style={styles.SearchInput}
                placeholder="Search Products"
            />

            <Ionicons
                name="search-outline"
                size={20}
                style={styles.searchIcon}
            />

            <TouchableOpacity>
                <Image source={mike} style={styles.mike} />
            </TouchableOpacity>
        </View>
    )
}

export default SearchBar

const styles = StyleSheet.create({
    subContainer: {
        marginTop: Margins.smallerSixteen,
        alignItems: 'center'
    },

    SearchInput: {

        height: Sizes.middle,
        width: '90%',
        borderRadius: 6,
        paddingLeft: Padding.l,
        backgroundColor: '#FFFFFF',
        elevation: 3,

    },

    searchIcon: {
        position: 'absolute',
        left: Margins.smallest,
        top: Margins.smallTen
    },

    mike: {
        position: 'absolute',
        left: Margins.marginOForty,
        top: Margins.ThirtyONegt
    },
})