export const getFirebaseErrorMessage = (errorCode) => {
  switch (errorCode) {
    case "auth/invalid-credential":
      return "Invalid email or password";

    case "auth/network-request-failed":
      return "Please check your internet connection";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later";

    default:
      return "Something went wrong. Please try again.";
  }
};




export const getFirestoreErrorMessage = (errorCode) => {
  switch (errorCode) {
    case "permission-denied":
      return "You don't have permission to perform this action.";

    case "not-found":
      return "Requested document was not found.";

    case "already-exists":
      return "Document already exists.";

    case "resource-exhausted":
      return "Storage limit exceeded.";

    case "failed-precondition":
      return "Operation failed due to missing index or invalid state.";

    case "unavailable":
      return "Firestore service is temporarily unavailable.";

    case "deadline-exceeded":
      return "Request timed out. Please try again.";

    case "cancelled":
      return "Operation was cancelled.";

    case "invalid-argument":
      return "Invalid data provided.";

    case "unauthenticated":
      return "Please login again.";

    default:
      return "Something went wrong while accessing data.";
  }
};




// export const getFirebaseErrorMessage = (errorCode) => {
//   switch (errorCode) {
//     // Login Errors
//     case "auth/invalid-credential":
//       return "Invalid email or password.";

//     case "auth/user-not-found":
//       return "No account found with this email.";

//     case "auth/wrong-password":
//       return "Incorrect password.";

//     case "auth/invalid-email":
//       return "Please enter a valid email address.";

//     case "auth/user-disabled":
//       return "This account has been disabled.";

//     // Registration Errors
//     case "auth/email-already-in-use":
//       return "An account already exists with this email.";

//     case "auth/weak-password":
//       return "Password must be at least 6 characters long.";

//     case "auth/missing-password":
//       return "Password is required.";

//     case "auth/missing-email":
//       return "Email address is required.";

//     // Password Reset Errors
//     case "auth/expired-action-code":
//       return "This password reset link has expired.";

//     case "auth/invalid-action-code":
//       return "This password reset link is invalid.";

//     // Security Errors
//     case "auth/requires-recent-login":
//       return "Please login again and retry this action.";

//     case "auth/too-many-requests":
//       return "Too many failed attempts. Please try again later.";

//     // Network Errors
//     case "auth/network-request-failed":
//       return "Please check your internet connection.";

//     case "auth/internal-error":
//       return "Internal server error. Please try again.";

//     // Account Linking Errors
//     case "auth/account-exists-with-different-credential":
//       return "An account already exists with a different sign-in method.";

//     case "auth/credential-already-in-use":
//       return "This account is already linked to another user.";

//     // Generic
//     default:
//       return "Something went wrong. Please try again.";
//   }
// };