import Entypo from 'react-native-vector-icons/Entypo';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import styles from '../assets/styles/globalStyle';
const { StyleSheet, View, Text, requireNativeComponent } = require("react-native")
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';


const Call_LogC = ({ text, number, type, colour }) => {


   const MonthsNumberToName=(e)=>{
      switch (e){
         case 1 :
            return "Jan"
            break;
            case 2 :
               return "Feb"
               break;
               case 3 :
                  return "Mar"
                  break;
                  case 4 :
                     return "Apr"
                     break;
                     case 5 :
                        return "May"
                        break;
                        case 6 :
                           return "June"
                           break;
                           case 7 :
                              return "July"
                              break;
                              case 8 :
                                 return "Aug"
                                 break;
                                 case 9 :
                                    return "Sep"
                                    break;
                                    case 10 :
                                       return "Oct"
                                       break;
                                       case 11 :
                                          return "Nov"
                                          break;
                                          case 12 :
                                             return "Dec"
                                             break;
                                          default :
                                          return null

      }
   }

   const getcallTime = (e) =>{
      
     const currentTime = new Date().getTime()
   //   console.log(currentTime)
   const diffrence = currentTime-e
   // console.log(diffrence /(60*1000))
   const minuts = Math.floor(diffrence/(60*1000))
   const hours = Math.floor(diffrence/((60*60)*1000))
   const days = Math.floor(diffrence/(((24*(60*60))*1000)))
   const time= new Date(parseInt(e))
   const month  = MonthsNumberToName(time.getMonth()+1)
   const date = time.getDate()
   // console.log(days)
   // console.log(hours)
   if(minuts <1){
      return "Just now"
   }
   else if(hours<1){
      return `${minuts} Minutes ago`
   }
   else if(  hours<24){
      return `${hours} Hours ago`
   }
   else if (days<2){
    return  `Yesterday`
   }
  
   else{
      return `${date} ${month}`
   }

      
   }
   // console.log(type)
   return (
      <View style={CustomCallStyles.outer}>
         
      <View style={{flexDirection:"row",gap:10}} >
      <FontAwesome6 name="user-large" size={24} color="white" style={CustomCallStyles.iconBg} />
         {/* <Icon name="user-circle" size={50} color="#173144" /> */}
         <View style={CustomCallStyles.second}>
            <View><Text style={[CustomCallStyles.second_inner_number, CustomCallStyles.input_border ,type=="MISSED"? {color:"red"}:{color:"black"}]}>{number}</Text></View>

               {/* <MaterialCommunityIcons name={icon} size={16} color={colour} /> */}
            <View style={CustomCallStyles.second_inner}>
               {type == "INCOMING" ? (<MaterialCommunityIcons name={'phone-incoming'} size={16} color={colour} />) : type =="MISSED" ? 
               ((<MaterialCommunityIcons name={'phone-missed'} size={16} color={colour} />)) :((<MaterialCommunityIcons name={"phone-outgoing"} size={16} color={colour} />))
               
               }
               <Text style={CustomCallStyles.second_inner_text}>{ getcallTime(text)}</Text>
            </View>

         </View>
      </View>



         <Entypo name="dots-three-vertical" size={20} color="#173144F7" />
      </View>

   )
}

const CustomCallStyles = StyleSheet.create({
   outer: {
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      borderColor: '#C3C3C3',
      borderRadius: 8,
      borderWidth: 1,
      height: 65,
      paddingRight: 4,
      paddingLeft: 15,
      backgroundColor:'white',
      marginBottom: 10,
      marginHorizontal: 15
      // padding:25-10,

   },
   second: {
      
   },
   input_border: {
      paddingTop: 4,
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      width: "80%",
      height: 26
   },
   input_text: {
      color: '#000',
      fontSize: 18,
   },
   second_inner_number: {
      color: '#000',
      fontSize: 16,
   },
   second_inner_text: {
      paddingBottom: 4,
      paddingLeft: 8,
      fontSize: 11

   },

   second_inner: {
      paddingRight: '40%',
      flexDirection: "row",
   },
   iconBg:{
      borderWidth:1,
      backgroundColor:'#173144',
      borderRadius:100,
      // bottom:15,
      padding:13,
  }
})

export default Call_LogC