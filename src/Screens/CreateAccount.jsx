import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import Sizes from '../../src/styles/Sizes'
import Margins from '../styles/margin'
import Boldness from '../styles/boldness'
import { useNavigation } from '@react-navigation/native'


const App = () => {
  const Navigation = useNavigation()
  const GoogleImg = require('../Assets/Buttons.png')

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

        <View>
          <Image source={Lock} style={styles.ImageIcon} />
          <TextInput style={styles.PasswordInput} placeholder='Password' />

          <Image source={Eye} style={styles.ShowHideIcon} />
        </View>

        <View>
          <Image source={Lock} style={styles.ImageIcon} />
          <TextInput style={styles.ConfirmPassword} placeholder='Confirm Password' />
          <Image source={Eye} style={styles.ShowHideIcon} />
        </View>

        <Text style={styles.registerTxt}>By clicking the Register button, you agree           to the public offer</Text>

      </View>


      <TouchableOpacity style={styles.loginBtn} onPress={() => Navigation.navigate('GetStarted')}>
        <Text style={styles.loginText}>
          Create An Account
        </Text>
      </TouchableOpacity>

      <View style={styles.ContinueWithContainer}>
        <View style={styles.contnueWith}>
          <Text style={styles.ContinueWithTxt}>- OR Continue with -</Text>

          <View style={styles.footerButton}>
            <Image source={GoogleImg} />
          </View>
          <View style={{ justifyContent: 'space-evenly', flexDirection: 'row', height: 17, width: '194', marginTop: 28 }}>

            <Text style={{ fontSize: Sizes.m }}> I have already an account  </Text>


            <TouchableOpacity onPress={() => Navigation.navigate('Login')}>
              <Text style={styles.LogIn}>Login</Text>
            </TouchableOpacity>




          </View>

        </View>

      </View>
    </View>
  )
}

export default App

const styles = StyleSheet.create({

  container: {
    flex: 1,
    marginLeft: Margins.ThirtyTwo
  },

  welcome: {
    fontSize: Sizes.XXl,
    fontWeight: Boldness.L,
  },

  welcomWrapper: {
    height: Sizes.ET,
    width: Sizes.SizeOEF,
    marginTop: Margins.Marginlarge
  },

  UserIcon: {
    position: 'absolute',
    left: Margins.smallTen,
    top: Margins.smallMargin,
    zIndex: 1,
  },
  ImageIcon: {
    position: 'absolute',
    left: Margins.smaller,
    top: Margins.FortyEight,
    zIndex: 1,
  },
  ShowHideIcon: {
    position: 'absolute',
    left: Margins.marginsTET,
    top: Margins.Fifty,
    zIndex: 1,
  },

  input: {
    height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 10,
    marginTop: Margins.extraSmallMargin,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
    paddingLeft: 38

  },

  PasswordInput: {
    height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 10,
    marginTop: Margins.smallest,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
    paddingLeft: 38

  },

  ConfirmPassword: {
    height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 10,
    marginTop: Margins.smallest,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
    borderColor: Color.borderInputColor,
    paddingLeft: 38


  },

  registerTxt: {
    marginTop: Margins.nineteen,
    fontStyle: 'Montserrat',
    height: Sizes.small,
    width: Sizes.largeTFE,
    fontSize: Sizes.s



  },

  loginBtn: {
   height: Sizes.XXXl,
    width: Sizes.largeTOS,
    borderRadius: 4,
    backgroundColor: Color.buttonColor,
    marginTop: Margins.extraSmallMargin,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loginText: {
    textAlign: 'center',
    fontSize: Sizes.Ml,
    color: 'white'
  },



  ContinueWithContainer: {

    height:Sizes.sizeOTSix,
    width:Sizes.sizeONFour,
    marginTop: Margins.marginForty,
    marginLeft: Margins.marginSOneTwo

  },

  contnueWith: {
    alignItems: 'center',
    height: Sizes.mm,
    width: Sizes.OTF,

  },

  ContinueWithTxt: {
  },
  footerButton: {
    marginTop: Margins.marginThirtFiveHalf,
  },
  LogIn: {
    color: Color.buttonColor,
    textDecorationLine: 'underline'
  }

})