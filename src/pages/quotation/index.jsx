import { View, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native"
import QuotationComponent from "../quotation/particularComponent"
import Icon from "react-native-vector-icons/AntDesign"
import Header from "../../component/header"
import Footer from "../../component/Footer"
import { useState } from "react"

const QuotationList = ({ navigation }) => {
  const [data, setData] = useState([{
    quotationNo: 'A45658',
    inR: '2499.00', 
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  },{
    quotationNo: 'A45658',
    inR: '2499.00',
    date: '08-Nov 2023',
    addreSS: 'Pune - Mumbai'
  }])
  return (

    <View style={PlusIcon.container}>
      <>
        <Header navigation={navigation} details={{
          barbtn: {
            visible: false,
          },
          backbtn: {
            visible: true,
          },
          title: {
            visible: true,
            text: "Quotation"
          },
          searchbtn: {
            visible: true
          },
          threedots: {
            visible: true
          }
        }
        } />
        <ScrollView>
          <FlatList
            data={data} 
            renderItem={({ item }) => <QuotationComponent {...item} />}
            initialNumToRender={4}
          />
        </ScrollView>
        <TouchableOpacity onPress={() => navigation.navigate('AddQuotation')} style={PlusIcon.plusRelative}>
          <Icon name="pluscircle" size={50} color='#FF453A' />
        </TouchableOpacity>
        <Footer navigation={navigation} />
      </>

    </View>
  )
}
const PlusIcon = StyleSheet.create({

  plusRelative: {
    position: 'absolute',
    right: 25,
    bottom: 90
  },
  container: {
    flex: 1,
    backgroundColor: 'white'
  }
})

export default QuotationList