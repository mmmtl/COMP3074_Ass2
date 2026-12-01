import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AboutScreen from "./components/AboutScreen"
import CalculatorScreen from "./components/CalculatorScreen"

const Stack = createNativeStackNavigator()

function RootStack(){
  return (
    <Stack.Navigator 
      initialRouteName="Calculator" 
      screenOptions={{ 
        contentStyle: { backgroundColor: "#f6f4f0"},
        headerStyle: { backgroundColor: "#bc3727"}, headerTintColor: "#f6f4f0"
      }}
    >
        <Stack.Screen name="Calculator" component={CalculatorScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
    </Stack.Navigator>
  )
}

export default function App() {
  return (
    <NavigationContainer>
        <RootStack />
    </NavigationContainer>
  )
}
