import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Sizes from '../../src/styles/Sizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'
import Boldness from '../styles/Boldness'
import ContinueWithFooter from '../Component/ContinueWithFooter'
import Padding from '../styles/Padding'
import Borders from '../styles/Borders'
const App = () => {
  const Navigation = useNavigation()
  
  const Lock = require('../Assets/lock.png')
  const Eye = require('../Assets/eye.png')

  const userImg = require('../Assets/User.png')

  return (
    <View style={styles.container}>

      <View style={styles.welcomWrapper}>
        <Text style={styles.welcome}>Welcome
          Back!
        </Text>
      </View>

      <View>

        <Image source={userImg} style={styles.UserIcon} />
        <View style={styles.inputWrapper}>
          <TextInput style={styles.input} placeholder='Username or Email' />
        </View>

        <Image source={Lock} style={styles.ImageIcon} />
        <View>
          <TextInput style={styles.PasswordInput} placeholder='Password' />
        </View>
        <Image source={Eye} style={styles.ShowHideIcon} />


      </View>
      <TouchableOpacity style={styles.forgotPassword} onPress={() => Navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotTxt}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginBtn} onPress={() => Navigation.navigate('GetStarted')}>
        <Text style={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>
      <ContinueWithFooter />
    </View>
  )
}

export default App

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  welcome: {
    fontSize: Sizes.XXl,
    fontWeight: Boldness.L,
  },

  welcomWrapper: {
    height: Sizes.ET,
    width: Sizes.SizeOEF,
    marginLeft: Margins.ThirtyTwo,
    marginTop: Margins.Marginlarge
  },

  UserIcon: {
    position: 'absolute',
    left: Margins.FourFourMargin,
    top: Margins.smallMargin,
    zIndex: 1,
  },
  ImageIcon: {
    position: 'absolute',
    left: Margins.FourFourMargin,
    top: Margins.marginOForty,
    zIndex: 1,
  },
  ShowHideIcon: {
    position: 'absolute',
    left: Margins.marginThreeTen,
    top: Margins.marginOForty,
    zIndex: 1,
  },
  inputWrapper: {

  },

  input: {
    height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 10,
    marginTop: Margins.extraSmallMargin,
    marginLeft: Margins.ThirtyTwo,
    borderWidth: Borders.s,
    backgroundColor: Color.inputColor,
    paddingLeft: Padding.L
  },

  PasswordInput: {
    height: Sizes.XXXl,

    width: Sizes.largeTOS,
    borderRadius: 10,
    marginTop: Margins.smallest,
    marginLeft: Margins.ThirtyTwo,
    borderWidth: Borders.s,
    backgroundColor: Color.inputColor,
    paddingLeft: Padding.L

  },

  loginBtn: {
    height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 4,
    backgroundColor: Color.buttonColor,
    marginTop: Margins.smallMargin,
    marginLeft: Margins.ThirtyTwo,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#A8A8A9'
  },
  loginText: {
    textAlign: 'center',
    fontSize: Sizes.Ml,
    color: 'white'
  },
  forgotPassword: {
    marginLeft: Margins.marginTwoFT,
    marginTop: Margins.smallestOne,
  },
  forgotTxt: {
    color: Color.buttonColor
  },




})