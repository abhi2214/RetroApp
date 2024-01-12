import { ImageComponent, ScrollView, StyleSheet, Text,TouchableOpacity,View } from "react-native"
import Header from "../../component/header"
import Footer from "../../component/Footer"
import AddIcon from"react-native-vector-icons/Ionicons"
import Tagicon from"react-native-vector-icons/EvilIcons"

const AddLable=({navigation})=>{
   return <View style={{flex:1}}>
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
      <ScrollView>
<View style={[democss.demo1,{marginTop:10 }]}>
<TouchableOpacity style={{flexDirection:'row',alignItems:'center'}}><AddIcon style={democss.frist} name={'add'}/>
<Text style={democss.frist}>ADD LABLE</Text></TouchableOpacity>

<TouchableOpacity><Text style={democss.frist}>EDIT LABLES</Text></TouchableOpacity>

</View>

<TouchableOpacity>
<View style={democss.demo2}>
<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
<Tagicon  style={{paddingHorizontal:12,paddingVertical:15,backgroundColor:'#FFBF00',borderRadius:30,fontSize:25}} name={'tag'}/>
<Text style={{fontSize:18}}>VIP </Text>
</View>

<View>
    <Text style={democss.txt}>2</Text>
</View>

</View></TouchableOpacity>


<TouchableOpacity>
<View style={democss.demo2}>
<View style={democss.final}>
<Tagicon  style={{paddingHorizontal:12,paddingVertical:15,backgroundColor:'#d35400',borderRadius:30,fontSize:25}} name={'tag'}/>
<Text style={{fontSize:18}}>Customer </Text>
</View>

<View>
<Text style={democss.txt}>2</Text>
</View>

</View>
</TouchableOpacity>


<TouchableOpacity><View style={democss.demo2}>
<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
<Tagicon  style={{paddingHorizontal:12,paddingVertical:15,backgroundColor:'#A78179',borderRadius:30,fontSize:25,}} name={'tag'}/>
<Text style={{fontSize:18}}>Supplier </Text>
</View>

<View>
<Text style={democss.txt}>2</Text>
</View>

</View></TouchableOpacity>


<TouchableOpacity>
<View style={democss.demo2}>
<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
<Tagicon  style={{paddingHorizontal:12,paddingVertical:15,backgroundColor:'#6495ED',borderRadius:30,fontSize:25}} name={'tag'}/>
<Text style={{fontSize:18}}>Project A </Text>
</View>

<View>
<Text style={democss.txt}>1</Text>
</View>

</View></TouchableOpacity>




<TouchableOpacity><View style={democss.demo2}>
<View style={{flexDirection:'row',alignItems:'center',gap:10}}>
<Tagicon  style={{paddingHorizontal:12,paddingVertical:15,backgroundColor:'purple',borderRadius:30,fontSize:25}} name={'tag'}/>
<Text style={{fontSize:20}}>Project B </Text>
</View>

<View>
<Text style={democss.txt}>1</Text>
</View>

</View>
      </TouchableOpacity>
      </ScrollView>
      <Footer navigation={navigation}/>

    </>
    </View>
    
    }
    

const democss=StyleSheet.create({


frist:{
    color:'blue'
},demo1:{
  flexDirection:'row',justifyContent:'space-between',paddingHorizontal:20,paddingVertical:10,backgroundColor:'#F7F2F1',
},demo2:{
    flexDirection:'row',justifyContent:'space-between',paddingHorizontal:10,paddingVertical:10,backgroundColor:'white',marginTop:15,
},final:{
    flexDirection:'row',alignItems:'center',gap:10
},txt:{
    paddingHorizontal:15,paddingVertical:12,backgroundColor:'gray',borderRadius:15,color:'white'
}

})


    export default AddLable