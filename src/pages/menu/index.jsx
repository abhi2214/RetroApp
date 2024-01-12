import { View, Text, Image, StyleSheet, ScrollView,TouchableOpacity } from "react-native"
const quote = require('../../assets/images/Quotation.png')
const Bility = require('../../assets/images/Bility.png')
const Invoice = require('../../assets/images/Invoice.png')
const Bill = require('../../assets/images/bill.png')
const Money = require('../../assets/images/package.png')
const Package = require('../../assets/images/money.png')
import Header from "../../component/header"
import Footer from "../../component/Footer"
import { Dimensions } from "react-native"
import { blue } from "react-native-reanimated/lib/typescript/reanimated2/Colors"
import PackingList from "../packingList"
const windowWidth = Dimensions.get("window").width

const Menu = ({navigation}) => {
    return (
        <>
        <Header  navigation={navigation} details={{
          barbtn: {
            visible: true,
          },
          backbtn: {
            visible: false,
          },
          title: {
            visible: false,
            text: "title"
          },
          searchbtn: {
            visible: true
          },
          threedots: {
            visible: true
          }
        }
        } />
          <View style={HomePageStyling.container}>
        <ScrollView>
           <View style={{flexDirection:"row",justifyContent:"space-between" ,display:"flex", flexWrap:"wrap",marginTop:30}}>
           <TouchableOpacity onPress={()=>navigation.navigate('QuotationList')}>
           <View style={HomePageStyling.item}>
                <Image  source={quote}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>Quotation</Text>
            </View>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>navigation.navigate('LRBility')}>
           <View style={HomePageStyling.item}>
                <Image  source={Bility}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>LR Bility</Text>
            </View>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>navigation.navigate('Invoice')} >
           <View style={HomePageStyling.item}>
                <Image  source={Invoice}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>Invoice</Text>
            </View>
           </TouchableOpacity  >
           <TouchableOpacity onPress={()=>navigation.navigate('PackingList')} >
           <View style={HomePageStyling.item}>
                <Image  source={Money}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>Packing List</Text>
            </View>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>navigation.navigate('Bill')} >
           <View style={HomePageStyling.item}>
                <Image  source={Bill}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>Bill</Text>
            </View>
           </TouchableOpacity>
           <TouchableOpacity onPress={()=>navigation.navigate('MoneyReceipt')} >
           <View style={HomePageStyling.item}>
                <Image  source={Package}/>
                <Text style={{fontWeight:500,fontSize:16,color:"black"}}>Money Receipt</Text>
            </View>
           </TouchableOpacity>
           
            </View>
        </ScrollView>
       
        </View>
        <Footer navigation={navigation}/>
</>
    )
}

const HomePageStyling = StyleSheet.create({
    item:{
        width:windowWidth/3,justifyContent:"center",flexDirection:"column",alignItems:"center",marginVertical:20
    },
    container:{
        
        flex:1
    },
    menuBarStyling: {
        flexDirection: 'column',
        paddingTop: 50,
    },
    boxes: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    textStyle: {
        color: '#000000',
        fontSize: 16,
        fontWeight: '500'
    },
    firstline: {
        paddingTop: 10
    },
    lastLine: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingLeft: 26,
        paddingRight: 29,
    },
    bill: {
        paddingRight: 25
    }
})
export default Menu