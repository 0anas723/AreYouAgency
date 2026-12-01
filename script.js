
        // Firebase SDK for Google Analytics
        // import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";


const firebaseConfig = {
    apiKey: "AIzaSyD29RoNaWpF08jHNPyUJ8wR0OseZI78m6o",
    authDomain: "areyouagency-web.firebaseapp.com",
    databaseURL: "https://areyouagency-web-default-rtdb.firebaseio.com",
    projectId: "areyouagency-web",
    storageBucket: "areyouagency-web.appspot.com",
    messagingSenderId: "1060931252199",
    appId: "1:1060931252199:web:5317f22ddcf1c42f0b0942",
    measurementId: "G-D20P9H13M5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
// const analytics = getAnalytics(app);

// User-specific functions and listeners
let unsubscribeAuth = null; // To store the unsubscribe function

// Check auth state for dynamic content
function setupAuthStateListener() {
    unsubscribeAuth = onAuthStateChanged(auth, (user) => {
        if (user) {
            document.getElementById("userDisplayName").innerText = user.displayName || user.email; // Show user name/email
            document.getElementById("logoutBtn").style.display = "block"; // Show logout button

            // Fetch user role from Realtime Database
            const userRef = ref(db, "users/" + user.uid);
            onValue(userRef, (snapshot) => {
                const userData = snapshot.val();
                if (userData && userData.role) {
                    localStorage.setItem("currentUser", JSON.stringify({ email: user.email, name: user.displayName, role: userData.role }));
                } else {
                    // If role is not set, assign a default role (e.g., 'user')
                    localStorage.setItem("currentUser", JSON.stringify({ email: user.email, name: user.displayName, role: "user" }));
                }
            });

        } else {
            document.getElementById("userDisplayName").innerText = "Guest";
            document.getElementById("logoutBtn").style.display = "none";
            localStorage.removeItem("currentUser");
        }
    });
}

// Logout function
document.getElementById("logoutBtn").addEventListener("click", async () => {
    await signOut(auth);
    alert("تم تسجيل الخروج بنجاح!");
    // Clean up local storage as well
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
});

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    setupAuthStateListener(); // Start listening for auth state changes
});

// Function to handle dynamic routing for Web CVs
async function handleDynamicRouting() {
    const path = window.location.pathname;
    const parts = path.split("/").filter(Boolean);

    if (parts.length === 1) {
        const username = parts[0];
        // Here, you would fetch the CV data associated with the username from your database
        // For now, let's simulate fetching data
        console.log(`Attempting to load CV for username: ${username}`);

        // Example: Fetch from a 'web_cvs' collection in Firebase Realtime Database
        const cvRef = ref(db, `web_cvs/${username}`);
        onValue(cvRef, (snapshot) => {
            const cvData = snapshot.val();
            if (cvData) {
                console.log("CV Data found:", cvData);
                // Render the CV data using one of your templates
                // You would need to load CVTemplates here or ensure it's globally available
                // For now, let's just display it
                document.body.innerHTML = `<h1>Web CV for ${username}</h1><pre>${JSON.stringify(cvData, null, 2)}</pre>`;
            } else {
                document.body.innerHTML = `<h1>CV Not Found for ${username}</h1><p>Please check the username and try again.</p>`;
            }
        }, { onlyOnce: true }); // Use onlyOnce to read data once

    } else if (parts.length === 0) {
        // This is the root, do nothing or redirect to index if needed
        console.log("Root path detected.");
    } else {
        // Handle other routes or 404
        console.log("Other path detected:", path);
    }
}

// Call dynamic routing on page load
// This should be called after Firebase is initialized and accessible
// You might need to adjust when and where this is called based on your overall app structure.
// For now, calling it directly for demonstration.
handleDynamicRouting();
