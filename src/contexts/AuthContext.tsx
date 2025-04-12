import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser // Rename Firebase User type
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  Timestamp, // Import Timestamp
  serverTimestamp, // Import serverTimestamp for creation time
  FieldValue // Import FieldValue
} from 'firebase/firestore';
import { auth, db } from '../firebase'; // Import initialized Firebase services

// Define structure for Firestore user document
interface UserProfile {
  uid: string;
  email: string | null;
  fullName?: string;
  role?: 'user' | 'coach' | 'admin'; // Add role
  // Use Timestamp for reading, but allow FieldValue during creation
  createdAt?: Timestamp | FieldValue | null; 
  lastLogin?: Timestamp | FieldValue | null;
  subscription?: Subscription;
  // Add other fields as needed based on your Firestore structure
  appointments?: number; // Example from screenshot
}

// Updated Subscription interface
interface Subscription {
  type: 'free' | 'premium';
  status: 'active' | 'inactive' | 'pending';
  premium_end_date?: Timestamp | null; // Match screenshot field name and use Timestamp
  activationCode?: string; // Keep if you still use activation codes temporarily
}

// Combine Firebase User and UserProfile for currentUser state
type CurrentUser = FirebaseUser & UserProfile;

interface AuthContextType {
  currentUser: CurrentUser | null;
  loading: boolean;
  // login: () => void; // Remove Netlify login
  loginWithGoogle: () => Promise<boolean>;
  loginWithEmail: (email: string, password: string) => Promise<boolean>;
  createAccount: (email: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => void;
  activatePremium: (activationCode: string) => Promise<boolean>; // Keep for now, adapt logic
  isPremiumUser: () => boolean;
  // Updated signature to use Firebase UID
  updateUserPremium: (userId: string, hasPremium: boolean, expiresAt?: Date | Timestamp) => Promise<boolean>;
  isCoach: () => boolean;
}

// Default context remains similar but reflects new types/defaults
const defaultContext: AuthContextType = {
  currentUser: null,
  loading: true, // Start loading as true until auth state is determined
  // login: () => {},
  loginWithGoogle: async () => false,
  loginWithEmail: async () => false,
  createAccount: async () => false,
  logout: () => {},
  activatePremium: async () => false,
  isPremiumUser: () => false,
  updateUserPremium: async () => false,
  isCoach: () => false
};

const AuthContext = createContext<AuthContextType>(defaultContext);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true); // Initialize loading state

  // --- Firestore Helper ---
  const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
    const userDocRef = doc(db, 'SAW_users', uid);
    const userDocSnap = await getDoc(userDocRef);
    if (userDocSnap.exists()) {
      // Explicitly cast to UserProfile for type safety
      return { uid, ...userDocSnap.data() } as UserProfile;
    } else {
      console.log("No such user profile document!");
      return null;
    }
  };

  // --- Firebase Auth State Listener ---
  useEffect(() => {
    // Listen for authentication state changes
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed. Firebase user:", user);
      setLoading(true); // Set loading when auth state changes
      if (user) {
        // User is signed in, get their profile from Firestore
        console.log(`Fetching profile for UID: ${user.uid}`);
        const profile = await getUserProfile(user.uid);
        console.log("Fetched profile:", profile);

        if (profile) {
          // Combine Firebase user object with Firestore profile data
          setCurrentUser({ ...user, ...profile });
          console.log("Current user SET with profile:", { ...user, ...profile });

          // Update last login time (optional, fire and forget)
          const userDocRef = doc(db, 'SAW_users', user.uid);
          updateDoc(userDocRef, { lastLogin: serverTimestamp() }).catch(err => console.error("Error updating last login:", err));

        } else {
          // Handle case where user is authenticated but profile doesn't exist
          console.error("User authenticated but no profile found for UID:", user.uid);
          // For now, just set the Firebase user object, might lack profile data
          // Consider creating a basic profile on the fly or logging out
           setCurrentUser({
             ...user,
             uid: user.uid, // ensure uid is present
             // Provide default/empty profile fields if needed
             email: user.email,
             role: 'user',
             subscription: { type: 'free', status: 'active', premium_end_date: null }
           });
           console.log("Current user SET with basic info ONLY:", { ...user, uid: user.uid, email: user.email });
          // Or force logout:
          // await signOut(auth);
          // setCurrentUser(null);
        }
      } else {
        // User is signed out
        console.log("User signed out, setting currentUser to null");
        setCurrentUser(null);
      }
      console.log("Auth loading finished.");
      setLoading(false); // Set loading to false once user state is resolved
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []); // Empty dependency array means this effect runs once on mount

  // --- Authentication Functions ---

  // Removed Netlify login function

  const loginWithEmail = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Auth state listener will handle setting currentUser and profile
      setLoading(false);
      return true;
    } catch (error) {
      console.error('Error logging in with email:', error);
      setLoading(false);
      return false;
    }
  };

  const createAccount = async (email: string, password: string, fullName: string): Promise<boolean> => {
    // setLoading(true); // Consider moving setLoading(true) just before the try block if needed
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Create user document in Firestore
      const userDocRef = doc(db, 'SAW_users', user.uid);
      const newUserProfileData: Omit<UserProfile, 'uid' | 'createdAt' | 'lastLogin'> & { createdAt: FieldValue, lastLogin: FieldValue } = {
        email: user.email,
        fullName: fullName,
        role: 'user', // Default role
        createdAt: serverTimestamp(), // Use server timestamp
        lastLogin: serverTimestamp(),
        subscription: { // Default subscription
          type: 'free',
          status: 'active',
          premium_end_date: null
        },
        appointments: 0 // Default appointments
      };

      console.log(`Attempting to create Firestore profile for UID: ${user.uid}`);
      await setDoc(userDocRef, newUserProfileData);
      console.log(`Successfully created Firestore profile for UID: ${user.uid}`);

      // Auth state listener will pick up the new user and fetch the profile
      setLoading(false); // <<< ADDED: Set loading false on SUCCESS
      return true;
    } catch (error) {
      // Log the specific Firestore error if available
      console.error('Error during account creation or Firestore profile write:', error);
      // Check if error is an object and has a code property before accessing it
      if (typeof error === 'object' && error !== null && 'code' in error) {
        const firebaseError = error as { code?: string }; // Type assertion
        if (firebaseError.code && firebaseError.code.includes('permission-denied')) { 
          console.error('Firestore permission denied. Check security rules and auth state timing.');
        }
      }
      setLoading(false); 
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user profile already exists in Firestore
      const userDocRef = doc(db, 'SAW_users', user.uid);
      const docSnap = await getDoc(userDocRef);

      if (!docSnap.exists()) {
        // Profile doesn't exist, create it
        console.log(`Creating profile for new Google user: ${user.uid}`);
        // Explicitly define the type for the object being created
        const newUserProfileData: Omit<UserProfile, 'uid' | 'createdAt' | 'lastLogin'> & { createdAt: FieldValue, lastLogin: FieldValue } = {
          email: user.email,
          fullName: user.displayName || 'Google User', // Use Google display name
          role: 'user',
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
          subscription: {
            type: 'free',
            status: 'active',
            premium_end_date: null
          },
           appointments: 0
        };
        await setDoc(userDocRef, newUserProfileData);
      } else {
         // Profile exists, update last login (done by auth listener, but can force here if needed)
         // For explicit update if needed outside listener:
         // await updateDoc(userDocRef, { lastLogin: serverTimestamp() });
      }

      // Auth state listener handles setting currentUser
      // setLoading(false); // Listener will set loading to false
      return true;
    } catch (error) {
      console.error('Error logging in with Google:', error);
      // Handle specific errors like popup closed by user if necessary
      setLoading(false);
      return false;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      // Auth state listener will set currentUser to null
    } catch (error) {
      console.error('Error logging out:', error);
      setLoading(false); // Ensure loading is reset on error
    }
    // setLoading(false); // Listener will set loading to false
  };


  // Validate activation code and update user's subscription status in Firestore
  const activatePremium = async (activationCode: string): Promise<boolean> => {
     if (!currentUser) {
       console.error("Cannot activate premium: No user logged in.");
       return false;
     }
     setLoading(true);

     try {
       // --- Activation Code Validation (Example) ---
       // In a real app, fetch valid codes from Firestore or a backend
       const validCodes = ['PREMIUM2023', 'STARTWERK', 'TESTCODE']; // Keep demo codes for now
       const isValidCode = validCodes.includes(activationCode);

       if (!isValidCode) {
         console.log("Invalid activation code:", activationCode);
         setLoading(false);
         return false;
       }
       // --- End Validation ---

       const userDocRef = doc(db, 'SAW_users', currentUser.uid);

       // Calculate expiry date (e.g., 1 year from now)
       const expiryDate = new Date();
       expiryDate.setFullYear(expiryDate.getFullYear() + 1);
       const expiryTimestamp = Timestamp.fromDate(expiryDate); // Convert to Firestore Timestamp

       // Update the user's document in Firestore
       const updatedSubscription: Subscription = {
         type: 'premium',
         status: 'active',
         premium_end_date: expiryTimestamp,
         activationCode: activationCode // Optional: store the code used
       };

       await updateDoc(userDocRef, {
         subscription: updatedSubscription
       });

       // Fetch the updated profile to refresh local state
       const updatedProfile = await getUserProfile(currentUser.uid);
        if (updatedProfile) {
          setCurrentUser({ ...currentUser, ...updatedProfile }); // Merge existing user data with new profile
        }

       console.log(`Premium activated for user ${currentUser.email} until ${expiryDate.toLocaleDateString()}`);
       setLoading(false);
       return true;

     } catch (error) {
       console.error('Error activating premium account:', error);
       setLoading(false);
       return false;
     }
  };

  // Check if the current user has an active premium subscription based on Firestore data
  const isPremiumUser = (): boolean => {
    if (!currentUser?.subscription) return false;

    const sub = currentUser.subscription;
    const isPremium = sub.type === 'premium' && sub.status === 'active';

    // Check expiry date if it exists
    if (isPremium && sub.premium_end_date) {
        // Convert Firestore Timestamp to Date object for comparison
        const expiryDate = sub.premium_end_date.toDate();
        return expiryDate > new Date(); // Check if expiry date is in the future
    }

    return isPremium; // Return true if premium and no expiry date is set (or handle differently)
  };

  // Check user role from Firestore data
   const isCoach = (): boolean => {
     return currentUser?.role === 'coach' || currentUser?.role === 'admin'; // Allow admins coach access too
   };

  // Admin/Coach function to update a specific user's premium status in Firestore
  const updateUserPremium = async (userId: string, hasPremium: boolean, expiresAt?: Date | Timestamp): Promise<boolean> => {
    // Optional: Add check to ensure current user is a coach/admin before allowing this
     if (!isCoach()) {
       console.error("Permission denied: Only coaches or admins can update user premium status.");
       return false;
     }

    setLoading(true); // Consider if loading state is needed here, might affect coach UI

    try {
      const userDocRef = doc(db, 'SAW_users', userId);

      let newSubscription: Subscription;
      let expiryTimestamp: Timestamp | null = null;

      if (hasPremium) {
          // Determine expiry date: use provided value or default (e.g., 1 year from now)
          if (expiresAt) {
              expiryTimestamp = (expiresAt instanceof Timestamp) ? expiresAt : Timestamp.fromDate(expiresAt);
          } else {
              const defaultExpiryDate = new Date();
              defaultExpiryDate.setFullYear(defaultExpiryDate.getFullYear() + 1);
              expiryTimestamp = Timestamp.fromDate(defaultExpiryDate);
          }

          newSubscription = {
              type: 'premium',
              status: 'active',
              premium_end_date: expiryTimestamp
          };
      } else {
          // Revert to free subscription
          newSubscription = {
              type: 'free',
              status: 'active',
              premium_end_date: null // Clear expiry date for free users
          };
      }

      // Update the specific user's document in Firestore
      await updateDoc(userDocRef, {
        subscription: newSubscription
      });

      // If updating the *currently logged-in* user's status, refresh their local state
      if (currentUser && userId === currentUser.uid) {
        const updatedProfile = await getUserProfile(userId);
        if (updatedProfile) {
           setCurrentUser({ ...currentUser, ...updatedProfile });
         }
      }

      console.log(`Successfully updated premium status for user ${userId} to ${hasPremium}`);
      setLoading(false);
      return true;
    } catch (error) {
      console.error(`Error updating premium status for user ${userId}:`, error);
      setLoading(false);
      return false;
    }
  };

  // --- Context Value ---
  const value = {
    currentUser,
    loading,
    // login, // Removed
    loginWithEmail,
    loginWithGoogle,
    createAccount,
    logout,
    activatePremium,
    isPremiumUser,
    updateUserPremium,
    isCoach
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children} {/* Render children only when initial loading is complete */}
    </AuthContext.Provider>
  );
}; 