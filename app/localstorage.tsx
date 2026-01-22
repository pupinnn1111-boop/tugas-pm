import { SafeAreaView } from "react-native-safe-area-context";
import { Button, Text, TextInput, View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Localstorage() {
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [umur, setUmur] = useState("");

  const STORAGE_KEY = "data_siswa";

  async function saveData() {
    const data = { nama, kelas, jurusan, umur };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  async function getData() {
    const storedData = await AsyncStorage.getItem(STORAGE_KEY);
    if (storedData) {
      const data = JSON.parse(storedData);
      setNama(data.nama);
      setKelas(data.kelas);
      setJurusan(data.jurusan);
      setUmur(data.umur);
    }
  }

  async function removeData() {
    await AsyncStorage.removeItem(STORAGE_KEY);
    setNama("");
    setKelas("");
    setJurusan("");
    setUmur("");
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Nama: {nama}</Text>
      <Text style={styles.text}>Kelas: {kelas}</Text>
      <Text style={styles.text}>Jurusan: {jurusan}</Text>
      <Text style={styles.text}>Umur: {umur}</Text>

      <View style={{ marginVertical: 10 }}>
        <TextInput
          placeholder="Masukkan Nama"
          placeholderTextColor="#666"
          value={nama}
          onChangeText={setNama}
          style={styles.input}
        />

        <TextInput
          placeholder="Masukkan Kelas"
          placeholderTextColor="#666"
          value={kelas}
          onChangeText={setKelas}
          style={styles.input}
        />

        <TextInput
          placeholder="Masukkan Jurusan"
          placeholderTextColor="#666"
          value={jurusan}
          onChangeText={setJurusan}
          style={styles.input}
        />

        <TextInput
          placeholder="Masukkan Umur"
          placeholderTextColor="#666"
          value={umur}
          onChangeText={setUmur}
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      <Button title="Simpan Data" onPress={saveData} />
      <View style={{ height: 8 }} />
      <Button title="Ambil Data" onPress={getData} />
      <View style={{ height: 8 }} />
      <Button title="Hapus Data" onPress={removeData} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff", 
    padding: 20,
  },
  text: {
    color: "#000", 
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#000",
    color: "#000", 
    padding: 8,
    marginBottom: 8,
    borderRadius: 4,
  },
});