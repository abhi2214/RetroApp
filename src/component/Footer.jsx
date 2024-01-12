import {View ,Text, Touchable, TouchableOpacity } from 'react-native'
import Filter from "react-native-vector-icons/AntDesign"
import Addicon from 'react-native-vector-icons/AntDesign'
import TagIcon from 'react-native-vector-icons/SimpleLineIcons'
import BellIcon from 'react-native-vector-icons/EvilIcons'
const Footer = ({navigation})=>{
    
    return <View>
        <View style={{flexDirection:"row",justifyContent:"space-between",paddingHorizontal:10,paddingVertical:5,alignItems:"center"}}>
            <TouchableOpacity onPress={()=>navigation.navigate("LastActivity")} ><Filter name={"filter"} size={25} color={"#888585"} /></TouchableOpacity>
            <TouchableOpacity onPress={()=>{navigation.navigate('Menu')}}  ><Filter name={"file1"} size={25} color={"#888585"} /></TouchableOpacity>
            <TouchableOpacity onPress={()=>{navigation.navigate('AddLead')}} ><Addicon name={"pluscircle"} color={'#173144'}  size={49}/></TouchableOpacity>
            <TouchableOpacity onPress={()=>{navigation.navigate('AddLable')}} ><TagIcon name={"tag"} color={"#888585"} size={25}/></TouchableOpacity>
            <TouchableOpacity onPress={()=>{navigation.navigate('Notification')}} ><BellIcon name={"bell"} color={"#888585"} size={35}/></TouchableOpacity>

        </View>
    </View>
}
export default Footer