import React, { useRef, useState } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Video } from "expo-av";
import FaceCamera from "../components/FaceCamera";

export default function VideoPlayerScreen({ route }) {
  const { video } = route.params;
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleFaceDetected = ({ faces }) => {
    if (faces.length === 0) {
      videoRef.current.pauseAsync();
      setIsPlaying(false);
    } else if (!isPlaying) {
      videoRef.current.playAsync();
      setIsPlaying(true);
    }
  };

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri: video.uri }}
        style={styles.video}
        resizeMode="contain"
        shouldPlay
      />

      <FaceCamera onFacesDetected={handleFaceDetected} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  video: { width: Dimensions.get("window").width, height: 300 },
});
