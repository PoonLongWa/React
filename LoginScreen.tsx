import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';


const LoginScreen = ({navigation}) => {

const handleLogin =() => {
  navigation.navigate("HomeScreen");
};

  return (
    <View style={styles.container}>
      <Text> </Text>
      <TextInput style ={styles.input} />
      <TextInput style ={styles.input} />
      <TouchableOpacity style ={styles.input} onPress={handleLogin} > login</TouchableOpacity>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input:{
  borderColor: 'black',
  borderWidth: 1
  },
  button:{
width:'80%',
height:50,
borderColor:'black',
borderWidth:1

  }

  


});

export default LoginScreen;