import { StyleSheet, Text, View } from 'react-native'
import React, { Component } from 'react'

const Header = ({title,subtitle}) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.header}>{title}</Text>
      <Text style={styles.sub}>
        {subtitle}
      </Text>
    </View>
  );
};

const styles=StyleSheet.create({
    headerContainer: {
      backgroundColor: '#f0f0f0',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: '#fefdfd',
    },
    header: {
      fontSize: 50,
      fontWeight: 'bold',
      borderBottomColor: '#fefdfd',
    },
    header: {
      fontSize: 28,
      fontWeight: 'bold',
    },
    sub:{
    fontSize: 18,
    color:"blue"
    }
})
export default Header

