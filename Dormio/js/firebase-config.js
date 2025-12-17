// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDCGuL3ioAskfkfW9Xyu_41Wi75985Are8",
    authDomain: "dormio-hms.firebaseapp.com",
    databaseURL: "https://dormio-hms-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "dormio-hms",
    storageBucket: "dormio-hms.firebasestorage.app",
    messagingSenderId: "207050852564",
    appId: "1:207050852564:web:474084f76660c025885341"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
