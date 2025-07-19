const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, getDocs, updateDoc, deleteDoc, doc } = require('firebase/firestore');

// Firebase configuration
const firebaseConfig = {
  // Add your Firebase config here
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

class FirebaseService {
  constructor() {
    this.app = null;
    this.db = null;
    this.initialized = false;
  }

  initialize() {
    try {
      this.app = initializeApp(firebaseConfig);
      this.db = getFirestore(this.app);
      this.initialized = true;
      console.log('Firebase initialized successfully');
    } catch (error) {
      console.error('Error initializing Firebase:', error);
      this.initialized = false;
    }
  }

  async addGuest(guest) {
    if (!this.initialized) {
      return { success: false, error: 'Firebase not initialized' };
    }

    try {
      const docRef = await addDoc(collection(this.db, 'guests'), {
        ...guest,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error adding guest to Firebase:', error);
      return { success: false, error: error.message };
    }
  }

  async getGuests() {
    if (!this.initialized) {
      return { success: false, error: 'Firebase not initialized' };
    }

    try {
      const querySnapshot = await getDocs(collection(this.db, 'guests'));
      const guests = [];
      querySnapshot.forEach((doc) => {
        guests.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { success: true, guests };
    } catch (error) {
      console.error('Error getting guests from Firebase:', error);
      return { success: false, error: error.message };
    }
  }

  async updateGuest(firebaseId, updates) {
    if (!this.initialized) {
      return { success: false, error: 'Firebase not initialized' };
    }

    try {
      await updateDoc(doc(this.db, 'guests', firebaseId), {
        ...updates,
        updatedAt: new Date().toISOString()
      });
      
      return { success: true };
    } catch (error) {
      console.error('Error updating guest in Firebase:', error);
      return { success: false, error: error.message };
    }
  }

  async deleteGuest(firebaseId) {
    if (!this.initialized) {
      return { success: false, error: 'Firebase not initialized' };
    }

    try {
      await deleteDoc(doc(this.db, 'guests', firebaseId));
      return { success: true };
    } catch (error) {
      console.error('Error deleting guest from Firebase:', error);
      return { success: false, error: error.message };
    }
  }

  isInitialized() {
    return this.initialized;
  }
}

module.exports = FirebaseService; 