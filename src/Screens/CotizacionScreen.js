import React, { useEffect, useState } from "react";
import { View, Text,TouchableOpacity, ActivityIndicator } from "react-native";
import {SafeAreaView} from 'react-native-safe-area-context';
import { ubicaciones } from "../Data/propiedades";

const CotizacionScreen = ({route, navigation}) => {
    const {tipoPropiedades, cliente}=route.params;
    const [total,setTotal]= useState(0);
    const [cargando,setCargando]= useState(true);

    //los datos que van en el [] se llaman array de dependecias, es decir, cada vez que cambie el valor de alguna de las variables que estan en el array, se va a ejecutar la funcion que esta dentro del useEffect 
    useEffect(()=>{
// caludulo de impuestos
        const calcularImpuestos = () => {
            const estrato = ubicaciones.find(ubicacion => ubicacion.id === tipoPropiedades.id)?.estrato || 0; //busco el estrato de la ubicacion del inmueble, si no lo encuentra, le asigna 0
            const impuestoEstrato = estrato * 0.5;
            const subtotal = tipoPropiedades.precio;
            const totalCalculado = subtotal + (subtotal* impuestoEstrato);

            setTotal(totalCalculado);
            setTimeout(() =>{
                setCargando(false)
            },1500
            )

        }
        calcularImpuestos();

    },[])

    return (
        <SafeAreaView>
            <View>
                <Text>Cotizacion de Inmueble</Text>
            </View>
            <View>
                <Text>Documento del cliente: {cliente.cedula}</Text>
                <Text>Nombre del Cliente: {cliente.nombre}</Text>
                <Text>Propiedad: {tipoPropiedades.tipo}</Text>
                <Text>Estrato: {ubicaciones.estrato}</Text>
                <Text>total: {total}</Text>
                {cargando ? <ActivityIndicator size="large" color="#0000ff"/> : <Text>El total de la cotizacion es: {total}</Text>}


            </View>
        </SafeAreaView>


    )
};

export default CotizacionScreen;