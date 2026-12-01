import { Text, View, TextInput, Pressable, StyleSheet } from 'react-native'
import { Button } from '@react-navigation/elements'
import { useState } from 'react'


export default function CalculatorScreen(){
  const [hours, setHours] = useState("")
  const [hRate, setHRate] = useState("")
  const [tRate, setTRate] = useState("")
  const [results, setResults] = useState(null)
  
  // Trim whitespaces and convert to number
  let cleanHours = Number(hours.trim()) || 0
  let cleanHRate = Number(hRate.trim()) || 0
  let cleanTRate = Number(tRate.trim()) || 0 
  let pay = 0
  let overtimePay
  let totalPay = 0
  let tax = 0

  function calculatePay(){
    if (cleanHours <= 40){
      pay = cleanHours * cleanHRate
      overtimePay = 0
    }
    else{
      pay = 40 * cleanHRate
      overtimePay = (cleanHours - 40) * cleanHRate * 1.5
    }

    totalPay = pay + overtimePay
    tax = (pay * (cleanTRate / 100)).toFixed(2)

    setResults({
      pay: pay,
      overtime: overtimePay,
      total: totalPay,
      tax: tax
    })
  }

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <View>
        <Button screen="About" color="#531212" accesibilityLabel="Go to About section" style={{margin: 40}}>About</Button>

        <Text style={style.label}>Number of hours:</Text>
        <TextInput
          style={style.input}
          onChangeText={setHours}
          value={hours}
          keyboardType="decimal-pad"
        />

        <Text style={style.label}>Pay per hour:</Text>
        <TextInput
          style={style.input}
          onChangeText={setHRate}
          value={hRate}
          keyboardType="decimal-pad"
        />

        <Text style={style.label}>Tax rate (%):</Text>
        <TextInput
          style={style.input}
          onChangeText={setTRate}
          value={tRate}
          keyboardType="decimal-pad"
        />

        <Pressable style={style.button} onPress={calculatePay}>
          <Text style={{color: "#2a024f"}}>Submit</Text>
        </Pressable>
      </ View>

      {results && (
        <View>
        <Text>Pay: ${results.pay}</Text>

        <Text>Overtime Pay: ${results.overtime}</Text>

        <Text>Total Pay: ${results.total}</Text>

        <Text>Tax: ${results.tax}</Text>
        </View>
      )}

    </View>
  );
}

const style = StyleSheet.create({
  input: {
    height: 30, 
    margin: 10, 
    borderWidth: 1, 
    borderRadius: 3,
    padding: 10,
  },
  button: {
    backgroundColor: '#bedac4',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    margin: 40
  },
  label: {
    fontWeight: 'bold'
  }
})
