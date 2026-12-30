
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import React, { useState, useCallback } from 'react';
import api from '../service/api';
import { useFocusEffect } from '@react-navigation/native';

export default function MyIssues() {
  const [getMyIssues, setGetMyIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch issues whenever this screen becomes active
  useFocusEffect(
    useCallback(() => {
      const fetchMyIssues = async () => {
        try {
          setLoading(true);

          const response = await api.get('/issues');
          setGetMyIssues(response.data.issues);
        } catch (error) {
          console.error(
            error.response?.data || error.message
          );
        } finally {
          setLoading(false);
        }
      };

      fetchMyIssues();
    }, [])
  );

  // Delete issue
  const handleDelete = async (id) => {
    try {
      await api.delete('/issues/' + id);

      setGetMyIssues((previousIssues) =>
        previousIssues.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error(
        error.response?.data || error.message
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Issues</Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#007AFF"
        />
      ) : (
        <FlatList
          style={styles.list}
          contentContainerStyle={styles.listContent}
          data={getMyIssues}
          keyExtractor={(item) => item._id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No issues reported yet.
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.issueCard}>
              <Text style={styles.title}>
                {item.title}
              </Text>

              <Text style={styles.description}>
                {item.description}
              </Text>

              <Text>Category: {item.category}</Text>
              <Text>Priority: {item.priority}</Text>

              {item.imageUrl ? (
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.image}
                />
              ) : null}

              <Text style={styles.status}>
                Status: {item.status}
              </Text>

              <Pressable
                onPress={() => handleDelete(item._id)}
                style={styles.deleteButton}
              >
                <Text style={styles.deleteText}>
                  Delete Issue
                </Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  list: {
    flex: 1,
    width: '100%',
  },

  listContent: {
    paddingBottom: 20,
  },

  issueCard: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  description: {
    marginBottom: 8,
  },

  image: {
    width: 150,
    height: 150,
    borderRadius: 8,
    marginTop: 10,
  },

  status: {
    marginTop: 10,
    fontWeight: '600',
  },

  deleteButton: {
    backgroundColor: 'black',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    alignItems: 'center',
  },

  deleteText: {
    color: 'white',
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: 'gray',
  },
});
