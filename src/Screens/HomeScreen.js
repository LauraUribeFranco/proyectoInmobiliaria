import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

//importar la data de los inmuebles

import {tipoPropiedades, ubicaciones} from '../Data/propiedades';


const HomeScreen = () => {
    //el hoock siempre va en lam ñparte de arriba del retorno
        const [tipoSeleccionado, setTipoSeleccionado] = useState(null);
        const renderTipo =({item})=>{
            const seleccionado =tipoSeleccionado?.id === item.id; //verificva que el registro seleccionado sea igual al que se esta renderizando
            return(
                <ToushableOpacity
                onPress={()=>setTipoSeleccionado(item)} //cuando se presione el item se setea el estado con el item seleccionado    
                >
                    <view>
                        <Text>{item.tipo}</Text>
                        <Text>{item.descripcion}</Text>
                    </view>

                </ToushableOpacity>
            )

        }
const handleContinuar =()=>{
    //pregunto que el tipo seleccionado esta en true para poder continuar
    if(tipoSeleccionado){
        NavigationActivation.navigate('ClienteScreen',{tipoPropiedades:tipoSeleccionado})
     }
    } 

    return (
        // el safeareaview es el area segura de la pantalla, para que no se superponga con la barra de estado o el notch
        <SafeAreaView className="flex-1 bg-gray-50"> 
            <View className="flex-1 px-5 py-6">
                <Text>Cotizador Inmobiliario</Text>
                <Text>Selecciona el tipo de Inmueble</Text>
                <FlatList // para listar los tipos de propiedades
                    data= {tipoPropiedades} // de donde traigo la data
                    renderItem ={renderTipo} // como se va a renderizar cada item
                    keyExtractor = {item =>item.id} //es para ordenarlo
                    showsVerticalScrollIndicator={false}
                />
                {/* este boton es para continuar o ver lo siguiente del inmueble*/}
                <Button
                onPress={hanleContinuar}
                Disabled={!tipoSeleccionado} // si no hay un tipo seleccionado, el boton se deshabilita
                title="Continuar"
                className={`py-4 rounded-xl mb-4 ${tipoSeleccionado ? 'bg-emerald-600' : 'bg-gray-200'}`}
                
                />                

            </View>
        </SafeAreaView>
    )
}
export default HomeScreen 