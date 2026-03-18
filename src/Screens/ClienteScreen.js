import React, {useState} from 'react';
import React from 'react'
import {View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView,Alert,Platform, StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ClienteScreen = ({navigation, route}) => {
    const {tipoPropiedades} = route.params; //recibo el tipo de propiedad seleccionado en la pantalla anterior
    
    const [nombre, setNombre] = useState('');
    const [cedula, setCedula] = useState('');
    const [email, setEmail] = useState('');
    const [telefono, setTelefono] = useState('');

    //funcion de validacion de los campos del formulario
    const validarFormulario =()=>{
        //el .trim se para en el campo y valida que no este vacio
        if(!nombre.trim() && !cedula.trim()){
            Alert.altert('Campos requeridos','El nombre y la cedula son obligatorios, por favor completa la informacion');
            return;
        }
        navigation.navigate('CotizacionScreen',{
            tipoPropiedades,
            cliente:{
                nombre: nombre.trim(),
                cedula: cedula.trim(),
                email: email.trim(),
                telefono: telefono.trim()
            }
        })

}
return (
    <SafeAreaView>
        <KeyboardAvoidingView className= "flex-1">
            <ScrollView>
                <Text>Datos del cliente</Text>
                <Text>Cotizando la propiedad {tipoPropiedades.tipo}</Text>

                <Text>Nombre completo</Text>
                <TextInput 
                placeholder='Laura'
                placeholderTextColor='#9CAA3AF'
                value={nombre}
                onChangeText={setNombre}/>


                <Text>Cedula</Text>
                <TextInput 
                placeholder='1234567890'
                placeholderTextColor='#9CAA3AF'
                value={cedula}
                onChangeText={setCedula}/>

                <Text>Telefono</Text>
                <TextInput 
                placeholder='3147777777'
                placeholderTextColor='#9CAA3AF'
                value={telefono}
                onChangeText={setTelefono}/>

                <Text>Email</Text>
                <TextInput 
                placeholder='laura@example.com'
                placeholderTextColor='#9CAA3AF'
                value={email}
                onChangeText={setEmail}/>

                <TouchableOpacity
                    onPress={validarFormulario}
                    >
                    <Text>Cotizar</Text>
                </TouchableOpacity>



            
            </ScrollView>
        </KeyboardAvoidingView>


    </SafeAreaView>
)
}
export default ClienteScreen;