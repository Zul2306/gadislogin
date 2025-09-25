import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "./_layout";

export default function Dashboard() {
  const router = useRouter();
  const { isLoggedIn, setIsLoggedIn } = useAuth();

  // ✅ state untuk counter
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login"); // kalau belum login → balik ke login
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Dashboard</Text>

      {/* Counter */}
      <Text style={styles.counterText}>Angka: {count}</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.minusButton]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>➖</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.plusButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>➕</Text>
        </TouchableOpacity>
      </View>

      {/* Tombol Logout */}
      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  counterText: { fontSize: 22, marginBottom: 15 },
  row: { flexDirection: "row", gap: 15, marginBottom: 30 },
  button: { padding: 14, borderRadius: 8 },
  plusButton: { backgroundColor: "#22c55e" }, // hijau
  minusButton: { backgroundColor: "#facc15" }, // kuning
  logoutButton: { backgroundColor: "#ef4444", marginTop: 20 }, // merah
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 18 },
});
