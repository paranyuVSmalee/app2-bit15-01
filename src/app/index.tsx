import { FlatList, StyleSheet, Text, View } from 'react-native'

import products from '../products.json'

import Card from '@/components/card'

export default function App(){
  return(
    <View style={style.container}>

      <View style={style.header}>
       <Text style={style.title}>รายการสินค้า</Text>
      </View>

      <FlatList
      // ข้อมูลที่จะเรนเดอร์
      data={products}

      // คีย์หลัก
      keyExtractor={(item) => item.id.toString()}

      

      // component ที่จะแสดงผล
      renderItem={({item}) => (
        <Card id={item.id} name={item.name} image={item.image} price={item.price} />
      )}

      />

    </View>
  )
}
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212'
  },
  header: {
    backgroundColor: '#333333',
    margin: 10,
    padding: 16,
    borderRadius: 16
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff'
  }

})