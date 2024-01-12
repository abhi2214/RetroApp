import { Fragment, useEffect, useState } from 'react'
import { View, Text, TouchableOpacity,Image, StyleSheet } from 'react-native'
import { Dimensions } from 'react-native'
import { AppLogo } from '../assets/images'
import { useContext } from 'react'
import { GlobelContexter } from '../context/globelContexter'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Dialog from "react-native-dialog";
import Icon from "react-native-vector-icons/AntDesign"





const windowheight = Dimensions.get('window').height

const CustomDrawer = ({
    navigation
}) => { 
    
    const [sessdata,setSessData]=useState(null)
    const [dilogBox,setDilogBox]=useState(false)
    
    const {setNew_user,checkSession   } = useContext(GlobelContexter)
    const logutSession = ()=>{
        setDilogBox(true)
    
    }

    const logoutConfrimed = async()=>{
        try{
            await AsyncStorage.clear()
           checkSession()
        }
        catch(err){
            console.log(err)
        }

    }
    
    return <>
        <View style={customstyle.outcontainer}>
            <View style={customstyle.title} >
                <Image style={{width:150    ,resizeMode:"contain"}}  source={AppLogo}/>
                 </View>
                 <View style={{borderWidth:0.2,borderColor:"white",height:1}}>
                 </View>


               

                 <View style={{marginStart:10}}>
                    <Text>{sessdata }</Text>
                    <TouchableOpacity  onPress={()=>navigation.navigate('PackingList')} style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >Packing List</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('AddQuotation')} style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >Quotation Add</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('LRBility')} style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >LRBility</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('UserProfile')}   style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >UserProfile</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('CreateFollowUp')}  style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >CreateFollowUp</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('Bill')}  style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >Bill</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('MoneyReceipt')}  style={customstyle.option}>

                        <Text style={{fontSize:20}} >MoneyReceipt</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={()=>navigation.navigate('Invoice')}  style={customstyle.option}>
                        
                        <Text style={{fontSize:20}} >Invoice</Text>
                    </TouchableOpacity> 


                    <View style={{height:1,backgroundColor:"black",left:-5,marginTop:100}}></View>
<TouchableOpacity style={{}} onPress={()=>logutSession()}>
    <View style={{flexDirection:"row",alignItems:"baseline",gap:10}}><Text style={{fontSize:20}}>Logout</Text><Icon color="#173144" size={14} name={"poweroff"}/></View>
</TouchableOpacity>
{/* Dilog Box */}
<View>
    <Dialog.Container onBackdropPress={()=>setDilogBox(false)} visible={dilogBox}>
      <Dialog.Title>Logging out </Dialog.Title>
      <Dialog.Description>
        Are you sure to want to logout ?
      </Dialog.Description>
      <Dialog.Button onPress={()=>setDilogBox(false)} label="Cancel" />
      <Dialog.Button onPress={()=>logoutConfrimed()} label="Yes" />
    </Dialog.Container>
  </View>
                 </View>
        </View>
    </>
}
const customstyle = StyleSheet.create({
    outcontainer:{
        flex:1,
        position:"relative"
    },
    title:{
        height:windowheight/7,
        backgroundColor:"#173144",
        
        flexDirection:'row',
        justifyContent:"center",
        alignItems:"center"
    },
    option:{
        flexDirection:"row",
        gap:10,
        alignItems:"center",
        marginVertical:10
    }
})
export default CustomDrawer