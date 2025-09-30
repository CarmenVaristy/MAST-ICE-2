import * as React from "react";
import { View, Text, TextInput, Button, StyleSheet, FlatList, Alert } from "react-native";

export default function App() {
  const [module, setModule] = React.useState("");
  const [hours, setHours] = React.useState("");
  const [feedback, setFeedback] = React.useState("");
  const [studyData, setStudyData] = React.useState({});

  const handleAddHours = () => {
    const hrs = parseFloat(hours);

    if (!module) {
      Alert.alert("Error", "Please enter a module name.");
      return;
    }
    if (isNaN(hrs) || hrs < 0) {
      Alert.alert("Error", "Please enter a valid number for hours.");
      return;
    }

    if (hrs >= 3) setFeedback("Great job! 💪");
    else if (hrs >= 1) setFeedback("Good effort 📖");
    else setFeedback("Try to focus more ⏳");

    setStudyData((prev) => ({
      ...prev,
      [module]: (prev[module] || 0) + hrs,
    }));

    setModule("");
    setHours("");
  };

  const dataArray = Object.entries(studyData).map(([key, value]) => ({ key, value }));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Study Tracker</Text>

      <TextInput
        style={styles.input}
        placeholder="Module Name"
        value={module}
        onChangeText={setModule}
      />
      <TextInput
        style={styles.input}
        placeholder="Study Hours"
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
      />

      <Button title="Add Hours" onPress={handleAddHours} />

      {feedback !== "" && <Text style={styles.feedback}>{feedback}</Text>}

      <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "bold" }}>Summary:</Text>
      <FlatList
        data={dataArray}
        renderItem={({ item }) => (
          <Text style={styles.listItem}>
            {item.key}: {item.value} hours
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F8FF",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 20 },
  input: {
    height: 50,
    width: "80%",
    borderColor: "#888",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
  },
  feedback: { fontSize: 18, marginTop: 15, color: "#007AFF" },
  listItem: { fontSize: 18, padding: 10 },
});
