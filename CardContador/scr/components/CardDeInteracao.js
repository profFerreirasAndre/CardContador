import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function CardDeInteracao(props) {
  return (
    <View style={[styles.container, {borderColor: props.bordaView, color: props.corTitulo}]}>
        <Text style={[{color:props.corTitulo}, styles.titulo]}>{props.titulo}</Text>
        <Text style={[styles.subT, {borderColor:props.bordaSub}]}>{props.subtitulo}</Text>
    </View>

      );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderWidth: 2,
    borderRadius: 5,
    textAlign:'center',
    justifyContent:'center',
   
   
  },

  subT:{
    color: 'white',
    borderWidth: 2,
    borderRadius: 5,
    marginTop: 10,
    fontSize: 15,
    textAlign:'center'
  },

  titulo:{
    fontWeight: 'bold',
    fontSize:20,
  }
});