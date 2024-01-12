import { StyleSheet } from "react-native"
const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  inner_container: {
    paddingHorizontal:10
  },
  TextInput: {
    maxWidth: '100%',
    flexDirection: "row",
    paddingVertical: 10,
    justifyContent: 'space-around',
    marginStart: 10,
    marginEnd: 20,
  },
  Particulars: {
    Width: '100%',
    flexDirection: "row",
    paddingVertical: 10,
    justifyContent: 'space-around',

  },
   header_right_arrow: {
      padding: 10,
      height: 60,
      width: 120,
   },
   form_view: {
      flex: 1,
      padding: 20
   },
   feild_gap: {
      paddingTop: 15
   },
   form_to_view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderCurve: 'circular',
      borderRadius: 10,

      // width: 100,
      // justifyContent: 'space-around',
      // rowGap: 30,
      // paddingTop: 10,
   },

   feild_gap_gap: {
      width: '49%',
      //   padding: 10,
      //   borderWidth: 1,
      //   borderColor: '#cccccc',
      borderCurve: 'circular',
      borderRadius: 10, paddingTop: 10,

   },
   button_primary: {
      marginTop: 40,
      width: '100%',
      padding: 20,
      backgroundColor: 'rgba(255, 69, 58, 0.69)',
      textAlign: 'center',
      borderRadius: 5
   },
   button_text: {
      color: '#ffffff',
      textAlign: 'center',
      fontSize: 16,
      textTransform: 'uppercase',
      fontWeight: 'bold'
   },
   outer:{
      width:'93%',
      alignItems:"center",
      justifyContent:"space-between",
      flexDirection:"row",
      borderColor:'#C3C3C3',
      borderRadius:8,
      borderWidth:1,
      margin:15,
      height:70,
      paddingRight:6,
      paddingLeft:10

      // padding:25-10,
   
   },
   input_border:{
      alignItems:"center",
      height:40,
      justifyContent:"space-between",
      flexDirection:"row",
      width:"80%"
   },
   input_text: {
      color: '#000',
      fontSize: 18,
      fontWeight:'400'
   },
   second_inner_number:{
      color:'#000',
      fontSize:16,
   },
   second_inner_text:{
       paddingLeft:8,
       fontSize:11
       
   },
  
   second_inner:{
      paddingRight:'40%',
      flexDirection:"row",
   },
   text_red_color:{
      color:'#F34A4A'
   },
   outer_border:{
      alignItems: "center",
      justifyContent: "space-between",
      flexDirection: "row",
      borderColor: '#C3C3C3',
      borderRadius: 8,
      borderWidth: 1,
      marginTop: 20,
      marginLeft:15,
      marginRight:15,
      height: 65 ,
      paddingRight: 6,
      paddingLeft: 10,
  },

})

export default GlobalStyles
