import { View ,Text, ScrollView, KeyboardAvoidingView, BackHandler} from 'react-native'
import { TextInput } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'
import CustomButton from '../component/button'
import { useRoute } from '@react-navigation/native'
import { useContext, useState } from 'react'
import { DilogBoxAlert } from '../component/DilogBoxAlert'
import RegexValidation from '../Helpers/RegexValidation'
import { GET_VENDOR_SERVICE, SAVE_VENDOR_SERVICE } from '../service/apis'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { GlobelContexter } from '../context/globelContexter'



const NewUserWelcome = ({navigation})=>{
    
    const {sessToken,setNew_user,phone,checkSession}=useContext(GlobelContexter)
    

    // const userdata = useRoute()
    const [ temp,setTemp]= useState(false)
    // console.log(userdata)
    const [data,setData]=useState({
        email:null,
        firstname:null
    })
    

    const handleChange=(e,name)=>{
        // console.log(e,name)
        setData({
            ...data,
            [name]:e
        })
        console.log(data)
    }
    const handleSubmit =()=>{
        if(!data.email){
            DilogBoxAlert("Email is required")
        }
        else if(!RegexValidation.emailValidate(data.email)){
            DilogBoxAlert("Email is invalid")
        }
        else if(!data.firstname){
            DilogBoxAlert("Name is required")
        }
        else{
            setTemp(true)
            SAVE_VENDOR_SERVICE({
                ...data,
                sess_token:sessToken
                
            }).then((e)=>{
                setTemp(false)
                // console.log(e.data)
                getUserDetails()
            }).catch((err)=>{
                setTemp(false)
                console.log(err)
            })
        }
    }
const getUserDetails=()=>{
    GET_VENDOR_SERVICE({
        sessToken:sessToken

    }).then((e)=>{
        // console.log(e.data.data[0],"GETVENDERAPI")
        storeUserData(e.data.data[0])
    }).catch((err)=>{
        console.log(err)
    })
}

const storeUserData = async(e)=>{
    try{
        const data = await AsyncStorage.getItem("SESSION_DATA")
        const data_ = JSON.parse(data)
        data_.name = e.name
        data_.email = e.email,
        data_.newUser=0
                console.log(data_,"STOREUSERDATAFN")
     await AsyncStorage.setItem("SESSION_DATA",JSON.stringify(data_))
        console.log("new user created")
        checkSession()
    }catch(err){  
        console.log(err)
    }
}

    return<>
   
   <View style={{backgroundColor:"#173144",flex:1}}>
    <ScrollView>
    <View style={{marginTop:100}}>
        <Text style={{textAlign:"center",fontSize:25,color:"white"}}>Welcome To RetroPackers</Text>
    </View>
       <KeyboardAvoidingView>
       <View style={{backgroundColor:"white",marginHorizontal:10,paddingHorizontal:10,paddingVertical:20 ,marginTop:50,borderRadius:5}} >
        <View>
        <Text style={{color:"#173144",fontWeight:600 , fontSize:25,textAlign:"center"}} >registration</Text>
        <View style={{flexDirection:"row",justifyContent:"center",marginTop:10}}> 
            <Icon size={80} color={"#173144"} name="person-circle-outline"/>
        </View>
        <View style={{marginTop:10}}>
        <Text style={{marginVertical:10}} >Enter your name</Text>
        <TextInput style={{paddingHorizontal:10,borderColor:"black",borderWidth:0.5,borderRadius:10}}  onChangeText={(e)=>handleChange(e,"firstname")}  autoComplete='given-name' placeholder='Name'/>
        </View>
        <View style={{marginTop:10}}>
        <Text style={{marginVertical:10}} >Enter your Email</Text>
        <TextInput style={{paddingHorizontal:10,borderColor:"black",borderWidth:0.5,borderRadius:10}}  onChangeText={(e)=>handleChange(e,"email")} keyboardType='email-address' autoComplete='email' placeholder='Email'/>
        </View>
        <View style={{marginVertical:25}}>
            <Text style={{marginVertical:10}} >Enter your phone number</Text>
       <TextInput style={{paddingHorizontal:10,borderColor:"black",borderWidth:0.5,borderRadius:10}} editable={false} value={phone} keyboardType='numeric' placeholder='Phone number'/>
        </View>
       <CustomButton placeholder={"Register"} onPressFn={handleSubmit} disabled={temp}/>
        </View>
        </View>
       </KeyboardAvoidingView>
       </ScrollView>
    </View>
    </>
}
export default NewUserWelcome 