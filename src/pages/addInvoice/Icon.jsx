import React from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
const DynamicIcon = ({ name, size, color }) => {
  return (
    <View style={CustomStyles.icon}>
      <View style={CustomStyles.input_icon}>
        <Icon name={name} size={size} color={color} />
      </View>

    </View>
  );
};


const CustomStyles = StyleSheet.create({
  icon: {
  },
  input_icon: {
    position: 'absolute',
    right: 7,
    bottom: 12
  },
})

export default DynamicIcon;