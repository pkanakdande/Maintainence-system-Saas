import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet,ScrollView } from 'react-native';
import Header from './Header';
import IssueForm from './IssueForm';

export default function Home() {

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
    <ScrollView>
    <View style={styles.container}>
  <Header
    title="Fix Flow"
    subtitle="Report and manage maintenance issues easily."
  />

  {!isStarted && !isSubmitted && (
    <Pressable style={styles.button} onPress={handlePress}>
      <Text>Report an Issue</Text>
    </Pressable>
  )}

  {isStarted && !isSubmitted && (
    <IssueForm onSuccess={() => setIsSubmitted(true)} />
  )}

  {isSubmitted && (
    <View>
      <Text style={styles.success}>
        Issue submitted successfully!
      </Text>

      <Pressable style={styles.button} onPress={handleNewIssue}>
        <Text>Report Another Issue</Text>
      </Pressable>
    </View>
  )}
</View>
</ScrollView>
  )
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