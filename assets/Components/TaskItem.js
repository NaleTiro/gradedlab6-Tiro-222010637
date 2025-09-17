import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

const TaskItem = ({ task, onDelete }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{task.title}</Text>
      <Button title="Delete" onPress={() => onDelete(task.id)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    backgroundColor: "#f9f9f9",
  },
  text: {
    fontSize: 16,
  },
});

export default TaskItem;                                                   