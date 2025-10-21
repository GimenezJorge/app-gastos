// app.config.js
export default {
  expo: {
    name: "GastosApp",
    slug: "gastosapp",
    version: "1.0.0",
    platforms: ["ios", "android"],
    ios: {
      bundleIdentifier: "com.igs2.gastosapp",
    },
    android: {
      package: "com.igs2.gastosapp",
    },
    extra: {
      firebaseApiKey: "AIzaSyB5G6nuDZkklZXhXvAojc0UKcwvE0o85Bg",
      firebaseAuthDomain: "gastos-is2-2025.firebaseapp.com",
      firebaseProjectId: "gastos-is2-2025",
      firebaseStorageBucket: "gastos-is2-2025.firebasestorage.app",
      firebaseMessagingSenderId: "967557435665",
      firebaseAppId: "1:967557435665:android:777d79d2e192c372657cb0",
    },
  },
};
