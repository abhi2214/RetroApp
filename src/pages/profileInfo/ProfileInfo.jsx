import {StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native'
import CustomButton from '../../component/button'
import AddFile from '../../component/AddFile'
import Icon from "react-native-vector-icons/Ionicons"
import Whtspp from 'react-native-vector-icons/FontAwesome'
import SmsIcon from 'react-native-vector-icons/MaterialIcons'
import { useState } from 'react'
import OpenCamera from '../../utilities/OpenCamera'
import OpenGallery from '../../utilities/OpenGallery'
import OpenDocument from '../../utilities/OpenDocument'
import { useContext } from 'react'
import { GlobelContexter } from '../../context/globelContexter'
const ProfileInfo = ({navigation}) => {
    const {name,phone}=useContext(GlobelContexter)
const camerafn =  async ()=>{
    const cmera = await OpenCamera()
    console.log(cmera)
    showmdel(false)
}
const glryfn = async ()=>{
    const glry = await OpenGallery()
    console.log(glry)
    showmdel(false)
}
const docfn = async ()=>{
    const doc = await OpenDocument()
    console.log(doc)
    showmdel(false)
}

    const [model,showmdel]=useState(false)
    const modele=()=>{
        showmdel(true)
    }
    const closemodal=()=>{
        showmdel(false)
    }
    
    return <View>
        <ScrollView>
        <View style={custstyle.profilesec} >
            <View >

                <Icon name="person-circle-sharp" size={80} color="#173144" />
            </View>


            <View>
                <Text style={{ fontSize: 20,fontWeight:500 }} >{name}</Text>
                <Text style={{ fontSize: 15, marginTop: 3,fontWeight:500,color:"#4D4949" }}>{phone}</Text>
            </View>
        </View>

        <View style={{justifyContent:"center",flexDirection:'row',marginTop:10}}> 
           <TouchableOpacity style={custstyle.addlble} >
           <Text style={{fontFamily:"Roboto"}}>Add lable</Text>
            <Icon name="add" size={15} color={"black"}/>
           </TouchableOpacity>
        </View>

        {/* status */}
        <View style={[custstyle.shdow,custstyle.radius,{margin:10}]} >

            <View style={{padding:15}}>
                <Text style={{fontWeight:400,color:"#000000"}}>Status</Text>
            </View>
            <View style={custstyle.border_bottom}></View>
            <View style={{padding:15}}>
                <Text style={{fontSize:10,marginBottom:5}} >Assigned to</Text>
                <Text style={{fontFamily:"Roboto",fontSize:14}} >Textmail@gmail.com</Text>
            </View>
        </View>

        <View style={[custstyle.shdow,custstyle.radius,{margin:10}]} >

<View style={{padding:15}}>
    <Text style={{fontWeight:400}}>Contact info</Text>
</View>
<View style={custstyle.border_bottom}></View>
<View style={{padding:15}}>
    <Text style={{fontSize:10,marginBottom:5}} >Mobile Number</Text>
    <View>
        

    </View>
<View style={{flexDirection:"row",justifyContent:'space-between',paddingRight:30}}>
    <Text style={{fontWeight:400,color:"#000000"}} >91524201666</Text>
    <View style={{flexDirection:"row",gap:15}}>
    <TouchableOpacity><Whtspp color={"green"} size={25} name={"whatsapp"} /></TouchableOpacity>
    <TouchableOpacity><SmsIcon color={"black"} size={25} name={"sms"} /></TouchableOpacity>
    <TouchableOpacity><SmsIcon color={"black"} size={25} name={"call"} /></TouchableOpacity>

    </View>
</View>
</View>
</View>


<View style={[custstyle.shdow,custstyle.radius,{margin:10}]} >

<View style={{padding:15}}>
    <Text style={{fontWeight:400}}>File</Text>
</View>
<View style={custstyle.border_bottom}></View>
<TouchableOpacity onPress={modele} style={{padding:25,flexDirection:"row",gap:8,justifyContent:"center",alignItems:"center"}}>
   <SmsIcon name="add" color={'black'} size={19}/>
   <Text style={{fontSize:10}}>Add File</Text>
   
</TouchableOpacity>
<AddFile visible={model} opencamera={camerafn} Opengallery={glryfn} opendoc={docfn} onlcose={closemodal} />
</View>



<View style={[custstyle.shdow,custstyle.radius,{margin:10}]} >
            <View style={{padding:15}}>
                <Text style={{fontWeight:400}}>Follow Up</Text>
            </View>
            <View style={custstyle.border_bottom}></View>
            <TouchableOpacity  onPress={()=>navigation.navigate("CreateFollowUp")} style={{padding:25, alignItems:"center",flexDirection:"row",gap:8,justifyContent:"left",marginLeft:30}}>
   <SmsIcon name="add" color={'black'} size={19}/>
   <Text style={{fontSize:10,fontWeight:400}}>Create Follow</Text>
   
</TouchableOpacity>
        </View>


<CustomButton placeholder={"Submit"} />


</ScrollView>

    </View>
}
const custstyle = StyleSheet.create({
    roundshape: {

    },
    profilesec: {
        flexDirection: 'row',
        alignItems: "center",
        gap: 10,
        position: 'relative'
    },
    p_10: {
        padding: 10
    },
    addlble:{
        display:"flex",flexDirection:'row',alignItems:"center",gap:20,borderWidth:1,paddingHorizontal:2,borderRadius:10,borderColor:"black",paddingVertical:10,paddingHorizontal:15

    },
    shdow:{
        shadowColor: '#000',
    shadowOffset: { width: 10, height: 1 },
    shadowOpacity: 5,
    shadowRadius: 1  ,
    backgroundColor:"#FFFFFF"
    
    },
    border_bottom:{
     borderBottomWidth:1,
     borderBottomColor:"#C3C3C3"
    },
    radius:{
        borderRadius:10
    }

})
export default ProfileInfo