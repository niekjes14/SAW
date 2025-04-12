# Setting Up Authentication and Google Login

This document explains how to properly implement authentication in the "Sterk aan het Werk" application, focusing on Google OAuth login functionality.

## Prerequisites

1. A Google Cloud Platform account (https://cloud.google.com/)
2. A Netlify account for hosting (or similar service that supports OAuth)
3. Domain name for your production application

## Setting Up Google OAuth

### Step 1: Create a Google Cloud Project

1. Go to the Google Cloud Console (https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google OAuth API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google OAuth API" and enable it

### Step 2: Configure OAuth Consent Screen

1. Go to "APIs & Services" > "OAuth consent screen"
2. Select "External" user type (unless you have a Google Workspace domain)
3. Fill in the required fields:
   - App name: "Sterk aan het Werk"
   - User support email: Your email
   - Developer contact information: Your email
4. Add scopes:
   - `https://www.googleapis.com/auth/userinfo.email`
   - `https://www.googleapis.com/auth/userinfo.profile`
5. Add authorized domains (your website domain)
6. Complete the setup and publish the consent screen

### Step 3: Create OAuth Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create credentials" > "OAuth client ID"
3. Select "Web application" as the application type
4. Set a name for the client ID
5. Add authorized JavaScript origins:
   - For development: `http://localhost:3000` (or your local development URL)
   - For production: `https://your-domain.com`
6. Add authorized redirect URIs:
   - For development: `http://localhost:3000/auth/callback` 
   - For production: `https://your-domain.com/auth/callback`
7. Click "Create" and note the Client ID and Client Secret

## Integration with Netlify Identity

For a ready-to-use authentication solution, Netlify Identity can be used to easily integrate Google login.

### Step 1: Configure Netlify Identity in Your Site

1. In Netlify, go to your site settings
2. Go to "Identity" > "Settings"
3. Enable Identity service
4. Under "Registration" choose "Invite only" or "Open" depending on your needs
5. Enable "External providers" and select "Google"
6. Enter your Google Client ID and Client Secret obtained earlier

### Step 2: Update AuthContext.tsx

Replace the mock implementation with real Google authentication:

```typescript
// ... existing context imports and interfaces

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Netlify Identity
    netlifyIdentity.init();
    
    // Check for existing session
    const user = netlifyIdentity.currentUser();
    if (user) {
      setCurrentUser({
        email: user.email,
        user_metadata: {
          full_name: user.user_metadata?.full_name,
          avatar_url: user.user_metadata?.avatar_url,
          provider: user.app_metadata?.provider || 'email'
        }
      });
    }
    
    setLoading(false);
    
    // Set up event listeners
    netlifyIdentity.on('login', (user) => {
      const userData = {
        email: user.email,
        user_metadata: {
          full_name: user.user_metadata?.full_name,
          avatar_url: user.user_metadata?.avatar_url,
          provider: user.app_metadata?.provider || 'email'
        }
      };
      setCurrentUser(userData);
      netlifyIdentity.close();
    });
    
    netlifyIdentity.on('logout', () => {
      setCurrentUser(null);
    });
    
    return () => {
      netlifyIdentity.off('login');
      netlifyIdentity.off('logout');
    };
  }, []);
  
  const login = () => {
    netlifyIdentity.open('login');
  };
  
  const loginWithGoogle = async (): Promise<boolean> => {
    try {
      netlifyIdentity.open('login');
      // Focus on Google provider button using data attribute
      const googleButton = document.querySelector('[data-provider="google"]');
      if (googleButton && googleButton instanceof HTMLElement) {
        googleButton.click();
      }
      return true;
    } catch (error) {
      console.error('Google login error:', error);
      return false;
    }
  };
  
  const logout = () => {
    netlifyIdentity.logout();
  };
  
  // ... rest of context methods
};
```

## Alternative: Firebase Authentication

If you're not using Netlify, Firebase Authentication is another excellent option for implementing Google OAuth.

### Step 1: Set Up a Firebase Project

1. Go to the Firebase Console (https://console.firebase.google.com/)
2. Create a new project
3. Enable Google Authentication:
   - Go to "Authentication" > "Sign-in method"
   - Enable "Google" as a sign-in provider

### Step 2: Install Firebase SDK

```bash
npm install firebase
```

### Step 3: Implement Firebase Authentication

Create a firebase.js file:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
```

Update AuthContext.tsx to use Firebase:

```typescript
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

// ... rest of context

const loginWithGoogle = async (): Promise<boolean> => {
  setLoading(true);
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    const userData = {
      email: user.email,
      user_metadata: {
        full_name: user.displayName,
        avatar_url: user.photoURL,
        provider: 'google'
      }
    };
    
    setCurrentUser(userData);
    setLoading(false);
    return true;
  } catch (error) {
    console.error('Google login error:', error);
    setLoading(false);
    return false;
  }
};

const logout = async () => {
  try {
    await signOut(auth);
    setCurrentUser(null);
  } catch (error) {
    console.error('Logout error:', error);
  }
};
```

## Best Practices for Authentication

1. **Always use HTTPS**: Ensure your application is served over HTTPS to protect authentication information.

2. **Store user state securely**: Don't store sensitive information in localStorage. Consider using secure HTTP-only cookies for persistent sessions.

3. **Implement proper error handling**: Provide clear user feedback for authentication failures.

4. **Use frontend route guards**: Protect routes that require authentication using React Router guards.

5. **Implement token refresh**: If using JWT tokens, implement a refresh token mechanism.

6. **Regular security audits**: Periodically review your authentication implementation for vulnerabilities.

## Testing Your Google Login

1. Set up a test environment that doesn't affect production data
2. Create test accounts specifically for authentication testing
3. Test the login flow with various scenarios:
   - Successful login
   - Failed login
   - Account linkage (if a user tries to sign up with Google but already has an email account)
   - Session persistence
   - Logout functionality

## Troubleshooting Common Issues

1. **Redirect URI mismatch**: Ensure the redirect URIs in Google Cloud Console exactly match the ones your app is using.

2. **CORS issues**: Check for cross-origin resource sharing issues if authentication APIs are on a different domain.

3. **Popup blockers**: Some browsers block popups that are not triggered by a direct user action. Ensure login is initiated by a click event.

4. **Missing scopes**: If you're not getting the user information you need, verify that you've requested the appropriate OAuth scopes.

5. **Rate limiting**: Google has API rate limits. Implement proper error handling for rate limit responses. 