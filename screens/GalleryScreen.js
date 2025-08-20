import React, { useState, useEffect } from "react";
import { View, Button, FlatList, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function GalleryScreen({ navigation }) {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    const stored = await AsyncStorage.getItem("videos");
    if (stored) {
      setVideos(JSON.parse(stored));
    }
  };

  const saveVideos = async (list) => {
    await AsyncStorage.setItem("videos", JSON.stringify(list));
  };

  const pickVideo = async () => {
    let result = await DocumentPicker.getDocumentAsync({
      type: "video/*",
      copyToCacheDirectory: true,
    });

    if (result.type === "success") {
      const newList = [...videos, result];
      setVideos(newList);
      saveVideos(newList);
      navigation.navigate("VideoPlayer", { video: result });
    }
  };

  const openVideo = (video) => {
    navigation.navigate("VideoPlayer", { video });
  };

  return (
    <View style={styles.container}>
      <Button title="Pick a Video" onPress={pickVideo} />

      <FlatList
        data={videos}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => openVideo(item)}>
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { padding: 15, borderBottomWidth: 1, borderColor: "#ccc" },
});
