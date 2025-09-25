import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";

export default function Register() {
  const router = useRouter();

  // State form
  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [noHp, setNoHp] = useState("");
  const [gender, setGender] = useState("male");
  const [alamat, setAlamat] = useState("");

  // Handle date change
  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || tanggalLahir;
    setShowDatePicker(Platform.OS === "ios");
    setTanggalLahir(currentDate);
  };

  const handleRegister = () => {
    Alert.alert(
      "Data Registrasi",
      `Nama: ${nama}\nUsername: ${username}\nEmail: ${email}\nTanggal Lahir: ${tanggalLahir.toLocaleDateString()}\nPassword: ${password}\nNo. HP: ${noHp}\nGender: ${gender}\nAlamat: ${alamat}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Register</Text>

      <TextInput
        placeholder="Nama"
        value={nama}
        onChangeText={setNama}
        style={styles.input}
      />
      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      {/* Tanggal Lahir */}
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowDatePicker(true)}
      >
        <Text>{tanggalLahir.toLocaleDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={tanggalLahir}
          mode="date"
          display="default"
          onChange={onChangeDate}
        />
      )}

      {/* Password + toggle */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <TouchableOpacity
          style={styles.showBtn}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={{ color: "#4f46e5" }}>
            {showPassword ? "Hide" : "Show"}
          </Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="No. HP"
        value={noHp}
        onChangeText={setNoHp}
        keyboardType="phone-pad"
        style={styles.input}
      />

      {/* Gender dropdown */}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
        >
          <Picker.Item label="Laki-laki" value="male" />
          <Picker.Item label="Perempuan" value="female" />
        </Picker>
      </View>

      <TextInput
        placeholder="Alamat"
        value={alamat}
        onChangeText={setAlamat}
        multiline
        numberOfLines={3}
        style={[styles.input, { height: 80, textAlignVertical: "top" }]}
      />

      {/* Tombol Register */}
      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      {/* Tombol kembali ke Login */}
      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.buttonText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f7fa",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  showBtn: { padding: 12 },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#4f46e5",
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  secondaryButton: { backgroundColor: "#6b7280" },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
