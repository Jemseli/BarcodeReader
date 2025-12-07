import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions, BarcodeScanningResult } from "expo-camera";

export default function BarcodeReader() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState("");

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = (result: BarcodeScanningResult) => {
    if (!scanned) {
      setScanned(true);
      setBarcode(result.data);
    }
  };

  if (!permission) {
    return <Text>Pyydetään kameran lupaa</Text>;
  }

  if (!permission.granted) {
    return <Text>Ei kameran käyttöoikeutta</Text>;
  }

  return (
    <View style={styles.container}>
      
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      <View style={styles.bottomBox}>
        <Text style={styles.text}>Barcode: {barcode || "—"}</Text>

        {scanned && (
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setScanned(false);
              setBarcode("");
            }}
          >
            <Text style={styles.buttonText}>SCAN AGAIN</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 4 },
  bottomBox: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderTopWidth: 2,
    borderTopColor: "#ccc",
  },
  text: { fontSize: 20, marginBottom: 20 },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: "#007bff",
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontSize: 16 },
});