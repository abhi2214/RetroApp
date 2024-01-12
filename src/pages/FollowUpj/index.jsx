import { Text } from "react-native"
import HeaderComponent from "../../component/header"
import CustomTextFeild from "../../component/textfeild"
import styles from "../../assets/styles/globalStyle"
import Icon from 'react-native-vector-icons/FontAwesome6';

const { View, ScrollView,TouchableOpacity} = require("react-native")

const AddLeadLayout = () => {
   // const { container, form_view, feild_gap } = CustomStyles
   return (
      <View style={styles.container}>
         <HeaderComponent />
         <ScrollView>
            <View style={styles.form_view}>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Name'}
                  />
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Email Address'}
                  />
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Phone Number 1'}
                  />
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Phone Number 2'}
                  />
               </View>
               <View style={styles.form_to_view}>
                  <View style={styles.feild_gap_gap}>
                     <CustomTextFeild
                        style={styles.feild_gap_gap}
                        placeholder={'From'}
                     />
                  </View>
                  <View style={styles.feild_gap_gap}>
                     <CustomTextFeild
                        style={styles.feild_gap_gap}
                        placeholder={'To'}
                     />
                  </View>
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Address'}
                  />
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Price'}
                  />
               </View>
               <View style={styles.feild_gap}>
                  <CustomTextFeild
                     style={styles.feild_gap}
                     placeholder={'Remark'}
                  />
               </View>
               <TouchableOpacity style={styles.button_primary}>
            <Text style={styles.button_text}>
                Submit  <Icon name="arrow-right-long" size={20} color="#FFF" style= {styles.header_right_arrow}/>
            </Text>
        </TouchableOpacity>


            </View>
         </ScrollView >
      </View >
   )
}



export default AddLeadLayout