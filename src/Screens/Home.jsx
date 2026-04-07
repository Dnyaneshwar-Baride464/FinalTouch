import {  Image,  StyleSheet,  TextInput,  View,  TouchableOpacity,  Text,  FlatList,  ActivityIndicator} from 'react-native'

import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import Sizes from '../styles/Sizes'
import Margins from '../styles/margin'
import Boldness from '../styles/Boldness'
// import fetchProducts from '../Api/GetApi'
import Categories from '../Component/Categories'
import axios from 'axios'
import SearchBar from '../Component/SearchProducts'
import Padding from '../styles/Padding'
const Home = () => {

  const Navigation = useNavigation()

  const ProfilePicture = require('../Assets/profilePicture.png')
  const LeftIcon = require('../Assets/leftIcon.png')

  const StylishLogo = require('../Assets/StylishLogo.png')

  // State
  const [products, setProducts] = useState([])
  const [searchProduct, setSearchProduct] = useState('')
  const [FilteredData, setFilteredData] = useState([])
  const [loading, setLoading] = useState(true)

  // Search Function

  const handleSearch = (query) => {
    setSearchProduct(query)

    const filtered = products.filter(item =>
      item.title?.toLowerCase().includes(query.toLowerCase())
    )

    setFilteredData(filtered)
    console.log(FilteredData, 'filtered')
  }

  // Fetch API
  const getData = async () => {
    try {
      setLoading(true)
      const result = await axios.get(
        'https://69afc347c63dd197feba11b5.mockapi.io/users'
      );
      setProducts(result.data)
    } catch (error) {
      console.log('Error ', error)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    getData()
  }, [])


  // Product Card
  const renderProducts = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.cart}
        onPress={() => Navigation.navigate('ShopPage', { selctedProduct: item })}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.productImage}
        />

        <Text numberOfLines={1} style={styles.title}>
          {item.title}
        </Text>

        <Text numberOfLines={2} style={styles.description}>
          {item.description}
        </Text>

        <Text style={styles.price}>₹ {item.price}</Text>

        <Text style={styles.rating}>
          ⭐ {item.rating?.rate} ({item.rating?.count})
        </Text>
      </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.headerContent}>
        <TouchableOpacity>
          <Image source={ProfilePicture} style={styles.profileImg} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={StylishLogo} />
        </TouchableOpacity>

        <TouchableOpacity>
          <Image source={LeftIcon} style={styles.LeftIconImg} />
        </TouchableOpacity>
      </View>

      {/* Search */}

      <SearchBar value={searchProduct}
        onChangeText={handleSearch} />
      {/* Categories */}

      <Categories />



      {/* Product List */}
      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: Margins.Fifty }} />
      ) : (
        <FlatList
          data={searchProduct.length > 0 ? FilteredData : products}
          renderItem={renderProducts}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: Padding.m }}
        />
      )}
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginBottom: Margins.marginTSvnT,
  },

  headerContent: {
    height: Sizes.LargeOne,
    flexDirection: 'row-reverse',
    marginTop: Margins.marginThirtFiveHalf,
    justifyContent: 'space-between',
    paddingHorizontal: Padding.M
  },

  profileImg: {
    height: Sizes.middle,
    width: Sizes.middle,
  },

  LeftIconImg: {
    height: Sizes.middle,
    width: Sizes.middle,
  },







  cart: {
    marginTop: Margins.smallerSixteen,
    flex: 1,
    marginLeft: Margins.smallerSixteen,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 2,
    height: Sizes.LargeTZF,
    width: Sizes.laegerOST,
    marginBottom: Margins.smallTen
  },

  productImage: {
    height: Sizes.SizeONS,
    width: Sizes.laegerOST,
    resizeMode: 'contain'
  },

  title: {
    fontSize: Sizes.s,
    marginTop: Margins.smallTen,
    fontWeight: Boldness.XL
  },

  price: {
    fontWeight: 'bold',
  },

  description: {
    marginTop: Margins.s
  }
})