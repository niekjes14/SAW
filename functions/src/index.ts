/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// functions/src/index.ts

// Import v2 auth trigger and types directly from 'firebase-functions'
// import { onAuthUserCreated } from "firebase-functions/v2/auth";
// import { UserRecord } from "firebase-admin/auth";
// import * as logger from "firebase-functions/logger";
// import * as admin from "firebase-admin";
// Remove unused v1/v2 https imports
// import {onRequest} from "firebase-functions/v2/https";
import * as functions from "firebase-functions";
import { UserRecord } from "firebase-admin/auth";
import * as logger from "firebase-functions/logger";
import * as admin from "firebase-admin";

// Import auth trigger and types
import { onAuthUserCreated } from "firebase-functions/v2/auth";

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

// Initialize Firebase Admin SDK (only once)
admin.initializeApp();

// Firestore instance
const db = admin.firestore();

/**
 * Triggered when a new user is created in Firebase Authentication.
 * Creates a corresponding user profile document in Firestore.
 */
export const createuserprofile = onAuthUserCreated(async (event) => {
  const user = event.data;
  
  // Log the event
  logger.info(`New user created: UID=${user.uid}, Email=${user.email}`, {structuredData: true});

  // --- Prepare the data for the Firestore document ---
  const newUserProfileData = {
    email: user.email || null,
    fullName: user.displayName || "Nieuwe Gebruiker",
    role: "user",
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    lastLogin: admin.firestore.FieldValue.serverTimestamp(),
    subscription: {
      type: "free",
      status: "active",
      premium_end_date: null,
    },
    appointments: 0,
  };

  // --- Create the document in Firestore ---
  const userDocRef = db.collection("SAW_users").doc(user.uid);

  try {
    await userDocRef.set(newUserProfileData);
    logger.info(`Successfully created Firestore profile for UID: ${user.uid}`, {structuredData: true});
    return null;
  } catch (error) {
    logger.error(
      `Error creating Firestore profile for UID: ${user.uid}`,
      {
           errorDetails: error,
           structuredData: true
      }
    );
    throw new Error(`Failed to create user profile for UID: ${user.uid}`);
  }
});

// Note: Function names in v2 often default to lowercase in deployment unless specified.
// The deployed name will likely be 'createuserprofile' based on the export name.

// You can add other Cloud Functions here if needed
