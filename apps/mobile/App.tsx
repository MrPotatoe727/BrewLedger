import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View, FlatList } from 'react-native'

export default function App() {
  const [venues, setVenues] = useState<{id: string, name: string, freshness: number}[]>([])
  useEffect(() => {
    fetch(`http://localhost:4000/v1/venues/nearby?lat=38.25&lon=-85.76`).then(r=>r.json()).then(setVenues).catch(()=>setVenues([]))
  }, [])
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby (demo)</Text>
      <FlatList data={venues} keyExtractor={i=>i.id} renderItem={({item})=> (
        <View style={styles.card}><Text>{item.name}</Text><Text>Freshness {item.freshness.toFixed(2)}</Text></View>
      )} />
      <StatusBar style="auto" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0E11', alignItems: 'stretch', justifyContent: 'center', padding: 24 },
  title: { color: '#E6EDF3', fontSize: 22, marginBottom: 8 },
  card: { backgroundColor: '#12161B', padding: 12, marginBottom: 8, borderRadius: 8 }
})
