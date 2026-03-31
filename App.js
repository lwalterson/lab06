import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TextInput, Button, TouchableOpacity } from 'react-native';
import { useState } from 'react'




export default function App() {
  let data = [
    {
      key: "1",
      description: "Title1",
      completed: false
    },
    { key: "2",
      description: "Title2",
      completed: false
    },
  ];
const[task, setTask]= useState([
  {key: "1",
      description: "Clean Room",
      completed: false
  },
  {key: "2",
      description: "Make Dinner",
      completed: false
  },
  {key: "3",
      description: "Finish Assignments",
      completed: false
  }
])
const [newTask, setNewTask]= useState('');


const [selectedId, setSelectedId]= useState(null);




const addTask =()=> {
  if (newTask.trim()=== "") return;
setTask([...task, { key: String(task.length + 1), description: newTask, completed: false }]);
    setNewTask('');
}
  let renderItem = ({ item }) => {
     const color = item.completed === true ? 'gray' : 'black';
     const textDecorationLine= item.completed === true ? 'line-through' : 'none'
    return(<TouchableOpacity  onPress={() => {
    const index = task.findIndex(i => i.key === item.key);
    const updatedTask = [...task];
    updatedTask[index] = {...task[index], completed: true};
    setTask(updatedTask);
  }
    }>
     <Text  style={{color: color, textDecorationLine: textDecorationLine, textDecorationStyle: 'solid'}}>{item.description}</Text>
    </TouchableOpacity>)
  };


  return (
    <View style={styles.container}>
      <Text>Todo</Text>
      <FlatList
        data={task}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        extraData={selectedId}
      />
      <TextInput onChangeText={(text)=> setNewTask(text)} style={styles.input}></TextInput>
      <Button onPress={addTask} title="Add" ></Button>
      <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    margin: 20,
    flex: 1,
    backgroundColor: '#b8d4eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input:{
    margin: 20,
    borderWidth: 2,
    backgroundColor: '#ffffff'
  }
});

