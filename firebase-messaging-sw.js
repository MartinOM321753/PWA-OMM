// Importamos las versiones compat de Firebase para SW
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");


firebase.initializeApp({
    apiKey: "AIzaSyCRum4XKd6hb8jXnYKZKsOzbjQrNaJ2HEo",
  authDomain: "pwa20223tn139.firebaseapp.com",
  projectId: "pwa20223tn139",
  storageBucket: "pwa20223tn139.firebasestorage.app",
  messagingSenderId: "534446603195",
  appId: "1:534446603195:web:f41c64aaa875d15a8de29e"
});

const messaging = firebase.messaging();

// Evento cuando llega un mensaje en segundo plano
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Notificación";
  const options = {
    body: payload.notification?.body || "",
    icon: "./"
  };
  self.registration.showNotification(title, options);
});

// Manejar clics en la notificación
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});


