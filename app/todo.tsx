import { SafeAreaView } from "react-native-safe-area-context";
import {
  Appbar,
  Button,
  Checkbox,
  Surface,
  TextInput,
  List,
} from "react-native-paper";
import { View, ScrollView, Text } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [Input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editInput, setEditInput] = useState("");

  async function loadTodo() {
    const storedTodos = await AsyncStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
    setLoading(false);
  }

  useEffect(() => {
    loadTodo();
  }, []);

  async function saveTodos(updatedTodos: Todo[]) {
    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  async function addTodo() {
    if (!Input.trim()) return;

    const newTodo: Todo = {
      id: Math.random().toString(),
      title: Input,
      completed: false,
    };

    const updatedTodos = [newTodo, ...todos];
    await saveTodos(updatedTodos);
    setInput("");
  }

  async function deleteTodos(id: string) {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    await saveTodos(updatedTodos);
  }

  async function toggleTodo(id: string) {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );
    await saveTodos(updatedTodos);
  }

  async function saveEdit(id: string) {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, title: editInput } : todo
    );
    await saveTodos(updatedTodos);
    setEditingId(null);
    setEditInput("");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content title="Todo" />
      </Appbar.Header>

      <View style={{ padding: 16 }}>
        <Surface style={{ padding: 16, borderRadius: 12, elevation: 4 }}>
          <TextInput
            label="New Todo"
            onChangeText={setInput}
            value={Input}
            mode="outlined"
            right={
              <TextInput.Icon icon="plus" onPress={addTodo} />
            }
          />
        </Surface>

        <ScrollView style={{ marginTop: 16 }}>
          {todos.map((todo) => (
            <Surface
              key={todo.id}
              style={{
                marginBottom: 12,
                borderRadius: 8,
                elevation: 2,
              }}
            >
              {editingId === todo.id ? (
                <View style={{ padding: 12 }}>
                  <TextInput
                    value={editInput}
                    onChangeText={setEditInput}
                    mode="outlined"
                  />
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "flex-end",
                      marginTop: 8,
                    }}
                  >
                    <Button onPress={() => setEditingId(null)}>
                      Cancel
                    </Button>
                    <Button onPress={() => saveEdit(todo.id)}>
                      Save
                    </Button>
                  </View>
                </View>
              ) : (
                <List.Item
                  title={() => (
                    <Text
                      style={{
                        textDecorationLine: todo.completed
                          ? "line-through"
                          : "none",
                      }}
                    >
                      {todo.title}
                    </Text>
                  )}
                  left={() => (
                    <Checkbox
                      status={
                        todo.completed ? "checked" : "unchecked"
                      }
                      onPress={() => toggleTodo(todo.id)}
                    />
                  )}
                  right={() => (
                    <View style={{ flexDirection: "row" }}>
                      <Button
                        onPress={() => {
                          setEditingId(todo.id);
                          setEditInput(todo.title);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        onPress={() => deleteTodos(todo.id)}
                      >
                        Delete
                      </Button>
                    </View>
                  )}
                />
              )}
            </Surface>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}