import { StyleSheet, Text, View, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  
    const [message, setMessage] = useState('');
  
  const testBackend = async () => {
    try {
      const res = await fetch('http://192.168.0.27:8080/hello'); // your Go backend
      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
      console.log(error);
      setMessage('Error connecting to backend');
    }
  };
  
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Text>{message || "Press the button to test backend"}</Text>
      <Button title="Test Backend" onPress={testBackend} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
