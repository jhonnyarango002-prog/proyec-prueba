// Paso 3: Inicialización
// ----------------------

// A. Pega tu objeto de configuración aquí
const firebaseConfig = {
    apiKey: "AIzaSyC...",
    authDomain: "mi-proyecto.firebaseapp.com",
    databaseURL: "https://mi-proyecto-default-rtdb.firebaseio.com",
    projectId: "mi-projecto-id",
    // ... otros campos ...
};

// B. Inicializa la aplicación
const app = firebase.initializeApp(firebaseConfig);

// C. Obtén la referencia al servicio que vas a usar
const database = firebase.database(); 
// Ahora puedes usar 'database' para leer o escribir datos.