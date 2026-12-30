
import { StyleSheet, Text, View, Pressable } from 'react-native';
import React, { useState } from 'react';
import Navigation from './navigation/Navigation';
export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePress = () => {
    setIsStarted(true);
  };

  const handleNewIssue = () => {
    setIsStarted(true);
    setIsSubmitted(false);
  };

  return (
   <Navigation/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  success: {
    color: 'green',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
});
