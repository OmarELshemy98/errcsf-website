import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";
import { getFirestore, collection, addDoc, setDoc, doc } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";

async function initFirebase() {
    try {
        const firebaseConfig = {
            apiKey: "AIzaSyD3K5SjhGah5Kg6FPCUCNC1swuRoXIFri4",
            authDomain: "errcsf-6c6f8.firebaseapp.com",
            projectId: "errcsf-6c6f8",
            storageBucket: "errcsf-6c6f8.appspot.com",
            messagingSenderId: "886725785884",
            appId: "1:886725785884:web:949360db65975e564b22d9",
            measurementId: "G-HBJZ34YW9Q"
        };

        console.log("Initializing Firebase...");
        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);
        const db = getFirestore(app);

        console.log("Firebase initialized successfully!");

        // Store globally for debugging
        window.firebaseAuth = auth;
        window.firebaseDB = db;

        // Check if user is already logged in
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, update UI
                localStorage.setItem('user', JSON.stringify({ email: user.email, uid: user.uid }));
                updateUIForLoggedInUser(user);
            } else {
                // User is signed out, update UI
                localStorage.removeItem('user');
                updateUIForLoggedOutUser();
            }
        });

    } catch (error) {
        console.log("Error initializing Firebase:", error);
    }
}

// Initialize Firebase
initFirebase();

let isSubmitting = false;

export async function submitForm(type) {
    if (isSubmitting) return; // Prevent multiple calls
    isSubmitting = true;

    if (type === 'register') {
        console.log('Registering user...');
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        const firstName = document.getElementById('firstName').value;
        const middleName = document.getElementById('middelName').value;
        const lastName = document.getElementById('lastName').value;
        const dateOfBirth = document.getElementById('date').value;
        const gender = document.getElementById('gender').value;
        const phoneNumber = document.getElementById('PhoneNumber').value;
        const emergencyPhoneNumber = document.getElementById('emergencyPhoneNumber').value;
        const country = document.getElementById('country').value;
        const nationality = document.getElementById('nationality').value;
        const address = document.getElementById('address').value;
        const photo = document.getElementById('photo').value;

        // Check if passwords match
        if (password !== confirmPassword) {
            isSubmitting = false;
            alert('Passwords do not match!');
            return;
        }

        // Check password length
        if (password.length < 8) {
            isSubmitting = false;
            alert('Password must be at least 8 characters long!');
            return;
        }

        // Check for special character using regex
        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (!specialCharRegex.test(password)) {
            isSubmitting = false;
            alert('Password must contain at least one special character!');
            return;
        }

        try {
            // Create user with email and password
            const userCredential = await createUserWithEmailAndPassword(window.firebaseAuth, email, password);
            const user = userCredential.user;

            // Save user profile data to Firestore
            const profileData = {
                id: user.uid,
                firstName,
                middleName,
                lastName,
                dateOfBirth,
                gender,
                phoneNumber,
                email,
                emergencyPhoneNumber,
                country,
                nationality,
                address,
                photo,
                createdAt: new Date()
            };

            await setDoc(doc(window.firebaseDB, 'profile', user.uid), profileData);

            alert("Registration successful!");
            hideForm('register');
        } catch (error) {
            console.log("Error during registration:", error);
            alert(error.message);
        } finally {
            isSubmitting = false; // Reset flag after completion (success or error)
        }
    } else if (type === 'login') {
        const email = document.getElementById('LoginEmail').value;
        const password = document.getElementById('LoginPassword').value;

        if (!email || !password) {
            alert('Please enter both email and password.');
            return;
        }

        try {
            // Log in the user with Firebase Authentication
            const userCredential = await signInWithEmailAndPassword(window.firebaseAuth, email, password);
            const user = userCredential.user;

            // Store user in local storage
            localStorage.setItem('user', JSON.stringify({ email: user.email, uid: user.uid }));

            alert('Login successful!');
            updateUIForLoggedInUser(user);
            hideForm('login');
        } catch (error) {
            console.log("Error during login:", error);
            alert(error.message);
        } finally {
            isSubmitting = false; // Reset flag after completion (success or error)
        }
    }
}

export async function logout() {
    await signOut(window.firebaseAuth);
    localStorage.removeItem('user');
    updateUIForLoggedOutUser();
    alert('Logout successful!');
}

function updateUIForLoggedInUser(user) {
    document.getElementById('loginTitle').style.display = 'none';
    document.getElementById('loginTitle2').style.display = 'none';
    document.getElementById('logoutTitle').style.display = 'flex';
    document.getElementById('logoutTitle2').style.display = 'flex';
    document.getElementById('registerNow').style.display = 'none';
    document.getElementById('registerNowshadow').style.display = 'none';
    document.getElementById('registerTitle').style.display = 'none';
    document.getElementById('registerTitle2').style.display = 'none';
    document.getElementById('userName').innerText = `Welcome ${user.email}`;
}

function updateUIForLoggedOutUser() {
    document.getElementById('loginTitle').style.display = 'flex';
    document.getElementById('loginTitle2').style.display = 'flex';
    document.getElementById('logoutTitle').style.display = 'none';
    document.getElementById('registerNow').style.display = 'flex';
    document.getElementById('registerNowshadow').style.display = 'flex';
    document.getElementById('logoutTitle2').style.display = 'none';
    document.getElementById('registerTitle').style.display = 'flex';
    document.getElementById('registerTitle2').style.display = 'flex';
    document.getElementById('userName').innerText = '';
}

// Check local storage on page load
window.addEventListener('load', () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
        // Automatically log in the user if they are stored in local storage
        updateUIForLoggedInUser(user);
    }
});