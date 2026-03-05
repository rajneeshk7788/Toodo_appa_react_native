import React from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import TodoItem from '../components/todo-item';

type Todo = {
  id: string;
  text: string;
  completed: boolean;
  subTodos?: Todo[];
};

export default function TodoScreen() {
  const [text, setText] = React.useState('');
  const [todos, setTodos] = React.useState<Todo[]>([]);

  function addTodo() {
    if (!text.trim()) return;
    const next: Todo = { id: Date.now().toString(), text: text.trim(), completed: false };
    setTodos((s) => [next, ...s]);
    setText('');
  }

  function toggleTodo(id: string) {
    const toggleRecursive = (list: Todo[]): Todo[] => {
      return list.map(t => {
        let updatedTodo = { ...t };

        if (t.id === id) {
          const newCompleted = !t.completed;
          // When toggling a parent, also toggle all its children
          const toggleChildren = (subs?: Todo[]): Todo[] | undefined => {
            return subs?.map(s => ({ ...s, completed: newCompleted, subTodos: toggleChildren(s.subTodos) }));
          };
          updatedTodo = { ...t, completed: newCompleted, subTodos: toggleChildren(t.subTodos) };
        } else if (t.subTodos && t.subTodos.length > 0) {
          const updatedSubs = toggleRecursive(t.subTodos);
          const allChildrenDone = updatedSubs.every(s => s.completed);
          updatedTodo = { ...t, subTodos: updatedSubs, completed: allChildrenDone };
        }

        return updatedTodo;
      });
    };
    setTodos((s) => toggleRecursive(s));
  }

  function deleteTodo(id: string) {
    const deleteRecursive = (list: Todo[]): Todo[] => {
      return list
        .filter(t => t.id !== id)
        .map(t => {
          if (t.subTodos && t.subTodos.length > 0) {
            const updatedSubs = deleteRecursive(t.subTodos);
            const allChildrenDone = updatedSubs.length > 0 ? updatedSubs.every(s => s.completed) : t.completed;
            return { ...t, subTodos: updatedSubs, completed: allChildrenDone };
          }
          return t;
        });
    };
    setTodos((s) => deleteRecursive(s));
  }

  function addSubTodo(parentId: string, subText: string) {
    if (!subText.trim()) return;
    const addRecursive = (list: Todo[]): Todo[] => {
      return list.map(t => {
        if (t.id === parentId) {
          const next: Todo = { id: Date.now().toString(), text: subText.trim(), completed: false, subTodos: [] };
          return { ...t, completed: false, subTodos: [next, ...(t.subTodos || [])] };
        }
        if (t.subTodos) {
          return { ...t, subTodos: addRecursive(t.subTodos) };
        }
        return t;
      });
    };
    setTodos((s) => addRecursive(s));
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <Text style={styles.subtitle}>{todos.length} items total</Text>
      </View>

      <View style={styles.inputCard}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onToggle={() => toggleTodo(item.id)}
            onDelete={() => deleteTodo(item.id)}
            onAddSubTodo={(txt) => addSubTodo(item.id, txt)}
            onToggleSubTodo={toggleTodo}
            onDeleteSubTodo={deleteTodo}
            onAddNestedSubTodo={addSubTodo}
          />
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.empty}>All caught up!</Text>
            <Text style={styles.emptySub}>Add a task to get started</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1C1C1E',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#8E8E93',
    marginTop: 4,
  },
  inputCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 16,
    padding: 12,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
    paddingHorizontal: 4,
    color: '#1C1C1E',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    height: 44,
    justifyContent: 'center',
    borderRadius: 12,
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  empty: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  emptySub: {
    fontSize: 15,
    color: '#8E8E93',
    marginTop: 8,
  },
});
