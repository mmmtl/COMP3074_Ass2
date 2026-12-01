import { Text, View } from 'react-native';

export default function AboutScreen() { 
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{flexDirection: "row"}}> 
      <Text style={{ fontWeight: "bold" }}>Name: </Text>
      <Text>Maria Tai Li</Text>
      </View>

      <View style={{flexDirection: "row"}}>
      <Text style={{ fontWeight: "bold" }}>Student Id: </Text>
      <Text>101563558</Text>
      </View>
    </View>
  );
}