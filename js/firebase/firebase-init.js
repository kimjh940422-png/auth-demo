import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-auth.js";

// 파이어베이스 CDN 내껄로 가져오기 
const firebaseConfig = {
  apiKey: "AIzaSyCBjMOk6wTOKJwKvwhXZeDnOljfbc9Ggw4",
  authDomain: "auth-demo-b2030.firebaseapp.com",
  projectId: "auth-demo-b2030",
  storageBucket: "auth-demo-b2030.firebasestorage.app",
  messagingSenderId: "1028352397420",
  appId: "1:1028352397420:web:eb9954c286496a970e4849",
  measurementId: "G-HP4S0ETECH"
};

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

  export {app, auth}
//============================== ^ 초기화작업