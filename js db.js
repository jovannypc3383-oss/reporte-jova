
//base de datos - jsdb.js
// Ejemplo simple de CRUD para una "tabla" de MongoDB simulada con JavaScript
// Campos: carro, modelo, tipo, kilometraje, numeroSerie

// 1-importar la libreria de mongodb
const { MongoClient } = require('mongodb');

//2 credenciales de mongodb atlas (mangodb cloud)
// Remplaza los valores con los datos de tu cuenta de MongoDB Atlas
// estos datos los puedes encontrar en: atlas.mongodb.com -> tu cluster -> Connect -> Connect your application
const username = "jovannypc3383_db_user"; // tu usuario de MongoDB Atlas
const password = "R4bOIGe68Yk0GdoA"; // tu contraseña de MongoDB Atlas
const clusterUrl = "cluster0.f3nlnpt.mongodb.net"; // la URL de tu cluster (sin el "https://")
const Nombre_app =  "jovanny's Org-2026-05-09";
const nombreBaseDatos = "jsdb"; // el nombre de tu base de datos

//3- armamos la conexion para mongodb atlas
//formato: mongodb+srv://<username>:<password>@<cluster-url>/<nombre-base-datos>?retryWrites=true&w=majority

            
const url ="mongodb+srv://${encodeURIComponent(jovannypc3383_db_user) }:$ {encodeURIComponent(<db_password)}@${clusterurl}/${nombreBaseDatos}?retryWrites=true&w=majority";
console.log(url);

return;


//4- creamos el cliente de MongoDB
const cliente = new MongoClient(url);

//variable global para almacenar la "tabla" de autos
let db;

// funcion para conectar a la base de datos
async function conectar() {
      await cliente.connect();
    baseDeDatos = cliente.db(nombreBaseDatos);
    console.log("✅ Conectado a MongoDB ");
  }
  
  // datos de conexion(mongodb debe estar instalada y corriendo en tu maquina)

const uri = "mongodb://localhost:27017"; // URL de conexión a MongoDB
const baseDeDatos = "jsdb,js"; // Nombre de la base de datos

//datos creamos el cliente de MongoDB
const cliente = new MongoClient(url);

//variable global para almacenar la "tabla" de autos
let baseDeDatos;

//funcion para conectar a la base de datos

//aqui se ejecuta las funciones de arriba
// puedes comentar o descomentar las qye quierasc probar
async function main() {

  //nos conectamos
  await conectar();

  

  //carros

 }

  // =========================
    // CREAR DATOS
    // =========================

    await carros.insertMany([
        {
            carro: "Mazda",
            modelo: 2020,
            tipo: "Automovil",
            kilometraje: 50000,
            numeroSerie: "ABC123"
        },
        {
            carro: "Toyota",
            modelo: 2021,
            tipo: "Camioneta",
            kilometraje: 30000,
            numeroSerie: "DEF456"
        },
        {
            carro: "Chevrolet",
            modelo: 2019,
            tipo: "Sedan",
            kilometraje: 70000,
            numeroSerie: "GHI789"
        }
    ]);

    console.log("Datos insertados");



    // =========================
    // LEER DATOS
    // =========================

    const listaCarros = await carros.find().toArray();

    console.log("Lista de carros:");
    console.log(listaCarros);



    // =========================
    // ACTUALIZAR DATOS
    // =========================

    await carros.updateOne(
        { carro: "Mazda" },
        {
            $set: {
                kilometraje: 55000
            }
        }
    );

    console.log("Kilometraje actualizado");



    // =========================
    // ELIMINAR DATOS
    // =========================

    await carros.deleteOne({
        carro: "Chevrolet"
    });

    console.log("Carro eliminado");



    // =========================
    // MOSTRAR DATOS FINALES
    // =========================

    const datosFinales = await carros.find().toArray();

    console.log("Datos finales:");
    console.log(datosFinales);



    // Cerrar conexión
    await client.close();


main();