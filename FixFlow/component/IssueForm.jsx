
import { View, Text, TextInput, Pressable, StyleSheet,Image } from 'react-native';
import React,{useState} from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import api from '../service/api';

const issueSchema = z.object({
  title: z.string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(100),

  description: z.string()
    .trim()
    .min(10, "Description must contain at least 10 characters")
    .max(200, "Description cannot exceed 200 characters"),

  category: z.string()
    .trim()
    .min(3, "Category must contain at least 3 characters")
    .max(50),

  priority: z.enum(["Low", "Medium", "High", "Critical"]),
});

export default function IssueForm({ onSuccess }) {
const [image, setImage] = useState(null);

const pickImage=async()=>{
  let result=await ImagePicker.launchImageLibraryAsync({
       mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  })

    if (!result.canceled) {
    setImage(result.assets[0].uri);
  }
}
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: "",
      priority: "Medium",
    },
    resolver: zodResolver(issueSchema),
  });

  const onSubmit = async (data) => {
    
    try{
    const issueData = {
  ...data,
  imageUrl: image,
   };
      await api.post("/issues",issueData)
    reset();
    onSuccess();
    setImage(null);
  }
  catch(err){
    console.error(err.response?.data || err.message);
  }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.label}>Report an Issue</Text>

      {/* Title */}
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Title"
            onChangeText={onChange}
            onBlur={onBlur}
            value={value}
          />
        )}
      />
      {errors.title && (
        <Text style={styles.error}>{errors.title.message}</Text>
      )}

      {/* Description */}
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.descriptionInput}
            placeholder="Description"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            onChangeText={onChange}
            onBlur={onBlur}
            value={value}
          />
        )}
      />
      {errors.description && (
        <Text style={styles.error}>{errors.description.message}</Text>
      )}

      {/* Category */}
      <Controller
        control={control}
        name="category"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Category"
            onChangeText={onChange}
            onBlur={onBlur}
            value={value}
          />
        )}
      />
      {errors.category && (
        <Text style={styles.error}>{errors.category.message}</Text>
      )}

      {/* Priority */}
      <Text style={styles.priorityLabel}>Select Priority</Text>

      <Controller
        control={control}
        name="priority"
        render={({ field: { onChange, value } }) => (
          <View style={styles.priorityContainer}>

            {["Low", "Medium", "High", "Critical"].map((item) => (
              <Pressable
                key={item}
                onPress={() => onChange(item)}
                style={[
                  styles.priorityButton,
                  value === item && styles.selectedPriority,
                ]}
              >
                <Text
                  style={[
                    styles.priorityText,
                    value === item && styles.selectedPriorityText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}

          </View>
        )}
      />
     
     <Pressable onPress={pickImage} style={styles.button}>
  <Text>Upload Image</Text>
</Pressable>
   {image && <Image source={{ uri: image }} style={{ width: 200, height: 200, marginTop: 10 }} />}
    {image && (
      <Pressable onPress={() => setImage(null)}>
        <Text style={{ color: 'red', marginTop: 8 }}>
          Remove Image
        </Text>
      </Pressable>
    )}
      {/* Submit */}
      <Pressable
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      >
        <Text style={styles.submitText}>Submit Issue</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 10,
  },

  label: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },

  descriptionInput: {
    width: '100%',
    height: 100,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    textAlignVertical: 'top',
  },

  error: {
    color: 'red',
    marginBottom: 10,
  },

  priorityLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  priorityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  priorityButton: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 5,
  },

  selectedPriority: {
    backgroundColor: '#007AFF',
  },

  priorityText: {
    color: '#000',
    fontWeight: '500',
  },

  selectedPriorityText: {
    color: '#fff',
  },

  submitButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },

  submitText: {
    fontWeight: 'bold',
    color: '#fff',
  },
 button: {
  backgroundColor: '#f0f0f0',
  padding: 12,
  marginTop: 15,
  borderRadius: 5,
  alignItems: 'center',
},
});
