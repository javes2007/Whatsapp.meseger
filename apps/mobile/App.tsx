import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return <View style={styles.container}>
    <View style={styles.mark}><Text style={styles.markText}>●</Text></View>
    <Text style={styles.brand}>Whatsapp Messenger</Text>
    <Text style={styles.title}>Conecta. Comparte.{'\n'}Comunícate.</Text>
    <Text style={styles.description}>Tu espacio independiente para conversar, compartir archivos y organizar tus contactos.</Text>
    <Text style={styles.version}>VERSIÓN INICIAL · 0.1.0</Text>
    <StatusBar style="light"/>
  </View>;
}
const styles=StyleSheet.create({container:{flex:1,backgroundColor:'#0B141A',alignItems:'center',justifyContent:'center',padding:28},mark:{width:68,height:68,borderRadius:22,backgroundColor:'#075E54',alignItems:'center',justifyContent:'center',marginBottom:22},markText:{color:'#D9FDD3',fontSize:30},brand:{color:'#E9EDEF',fontSize:17,fontWeight:'700',marginBottom:38},title:{color:'#E9EDEF',fontSize:34,lineHeight:42,fontWeight:'800',textAlign:'center'},description:{color:'#9AABB3',fontSize:14,lineHeight:23,textAlign:'center',marginTop:18,maxWidth:300},version:{color:'#62757D',fontSize:10,letterSpacing:1.5,marginTop:42}});
