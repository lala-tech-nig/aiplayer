import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { Camera } from "expo-camera";
import * as FaceDetector from "expo-face-detector";

export default function FaceCamera({ onFacesDetected }) {
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (!permission || !permission.granted) {
    return null;
  }

  return (
    <Camera
      style={styles.camera}
      type={Camera.Constants.Type.front}
      onCameraReady={() => setCameraReady(true)}
      onFacesDetected={cameraReady ? onFacesDetected : undefined}
      faceDetectorSettings={{
        mode: FaceDetector.FaceDetectorMode.fast,
        detectLandmarks: FaceDetector.FaceDetectorLandmarks.none,
        runClassifications: FaceDetector.FaceDetectorClassifications.none,
      }}
    />
  );
}

const styles = StyleSheet.create({
  camera: {
    position: "absolute",
    width: 1,
    height: 1,
    bottom: -100, // hide the preview
  },
});
