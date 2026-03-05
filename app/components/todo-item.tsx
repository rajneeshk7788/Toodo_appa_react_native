import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Props = {
    todo: { id: string; text: string; completed: boolean; subTodos?: any[] };
    onToggle: () => void;
    onDelete: () => void;
    onAddSubTodo: (text: string) => void;
    onToggleSubTodo: (id: string) => void;
    onDeleteSubTodo: (id: string) => void;
    onAddNestedSubTodo: (parentId: string, text: string) => void;
    depth?: number;
};

export default function TodoItem({
    todo,
    onToggle,
    onDelete,
    onAddSubTodo,
    onToggleSubTodo,
    onDeleteSubTodo,
    onAddNestedSubTodo,
    depth = 0
}: Props) {
    const [subText, setSubText] = useState('');
    const [isExpanded, setIsExpanded] = useState(true);
    const [showAddSub, setShowAddSub] = useState(false);

    const hasSubTodos = todo.subTodos && todo.subTodos.length > 0;

    return (
        <View style={[styles.container, { marginLeft: depth > 0 ? 12 : 0 }]}>
            {depth > 0 && <View style={styles.connector} />}

            <View style={[
                styles.card,
                todo.completed && styles.completedCard,
                depth > 0 && styles.subCard
            ]}>
                <View style={styles.row}>
                    {hasSubTodos && (
                        <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)} style={styles.expandBtn}>
                            <Text style={styles.expandText}>{isExpanded ? '−' : '+'}</Text>
                        </TouchableOpacity>
                    )}

                    <TouchableOpacity
                        onPress={onToggle}
                        style={[
                            styles.check,
                            todo.completed && styles.checkActive,
                            depth > 0 && styles.subCheck
                        ]}
                    >
                        {todo.completed && <Text style={[styles.checkIcon, depth > 0 && styles.subCheckIcon]}>✓</Text>}
                    </TouchableOpacity>

                    <Text style={[
                        styles.text,
                        todo.completed && styles.completedText,
                        depth > 0 && styles.subText
                    ]}>
                        {todo.text}
                    </Text>

                    <View style={styles.actions}>
                        {depth === 0 && (
                            <TouchableOpacity onPress={() => setShowAddSub(!showAddSub)} style={styles.actionBtn}>
                                <Text style={[styles.actionIcon, { color: '#007AFF' }]}>＋</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
                            <Text style={[styles.actionIcon, { color: '#FF3B30' }]}>✕</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {showAddSub && (
                    <View style={styles.subInputRow}>
                        <TextInput
                            style={styles.subInput}
                            placeholder="Add sub-task..."
                            placeholderTextColor="#999"
                            value={subText}
                            onChangeText={setSubText}
                            autoFocus
                        />
                        <TouchableOpacity
                            onPress={() => {
                                if (subText.trim()) {
                                    onAddSubTodo(subText);
                                    setSubText('');
                                    setShowAddSub(false);
                                    setIsExpanded(true);
                                }
                            }}
                            style={styles.subAddButton}
                        >
                            <Text style={styles.subAddButtonText}>Add</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {isExpanded && todo.subTodos && todo.subTodos.length > 0 && (
                <View style={styles.childrenContainer}>
                    {todo.subTodos.map(sub => (
                        <TodoItem
                            key={sub.id}
                            todo={sub}
                            onToggle={() => onToggleSubTodo(sub.id)}
                            onDelete={() => onDeleteSubTodo(sub.id)}
                            onAddSubTodo={(txt) => onAddNestedSubTodo(sub.id, txt)}
                            onToggleSubTodo={onToggleSubTodo}
                            onDeleteSubTodo={onDeleteSubTodo}
                            onAddNestedSubTodo={onAddNestedSubTodo}
                            depth={depth + 1}
                        />
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        marginBottom: 8,
    },
    connector: {
        position: 'absolute',
        left: -12,
        top: -8,
        bottom: 20,
        width: 2,
        backgroundColor: '#E5E5EA',
        borderBottomLeftRadius: 4,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F2F2F7',
    },
    subCard: {
        padding: 8,
        backgroundColor: '#F9F9F9',
        borderLeftWidth: 3,
        borderLeftColor: '#007AFF',
    },
    completedCard: {
        opacity: 0.7,
        backgroundColor: '#F2F2F7',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    expandBtn: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 4,
        backgroundColor: '#F2F2F7',
        borderRadius: 6,
    },
    expandText: {
        fontSize: 16,
        color: '#8E8E93',
        fontWeight: '600',
    },
    check: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    subCheck: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 1.5,
        marginRight: 8,
    },
    subCheckIcon: {
        fontSize: 10,
    },
    checkActive: {
        backgroundColor: '#34C759',
        borderColor: '#34C759',
    },
    checkIcon: {
        fontSize: 14,
        color: '#FFF',
        fontWeight: 'bold',
    },
    text: {
        flex: 1,
        fontSize: 16,
        color: '#1C1C1E',
        fontWeight: '500',
    },
    subText: {
        fontSize: 13,
        color: '#3A3A3C',
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#8E8E93',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionBtn: {
        padding: 6,
        marginLeft: 4,
    },
    actionIcon: {
        fontSize: 18,
        fontWeight: '400',
    },
    subInputRow: {
        flexDirection: 'row',
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F2F2F7',
        alignItems: 'center',
    },
    subInput: {
        flex: 1,
        height: 36,
        backgroundColor: '#F2F2F7',
        borderRadius: 8,
        paddingHorizontal: 10,
        marginRight: 8,
        fontSize: 14,
        color: '#1C1C1E',
    },
    subAddButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 12,
        height: 36,
        justifyContent: 'center',
        borderRadius: 8,
    },
    subAddButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
    childrenContainer: {
        marginTop: 4,
    }
});
