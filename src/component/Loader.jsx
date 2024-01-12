import { ActivityIndicator } from "react-native";
import { View } from "react-native";
const Loader = ()=>{
    return <>
    <View style={{flex:1,flexDirection:"row",justifyContent:"center"}} >
        <ActivityIndicator  size={50} animating={true} color={"#173144"} /></View></>
}
export default Loader