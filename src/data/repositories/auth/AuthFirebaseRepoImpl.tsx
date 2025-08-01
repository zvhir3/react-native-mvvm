import { UserModel } from "@domain/models/UserModel";
import { AuthRepository } from "@domain/repositories/AuthRepository";
import { auth, db } from "@shared/config/firebase_config";
import { AuthStorage } from "@shared/helpers/AuthStorage";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { UserMapper } from "@data/mappers/UserMapper";
import { FirebaseUserDTOMapper } from "@data/dtos/user/FirebaseUserDTO";

/**
 * Firebase implementation of AuthRepository.
 *
 * Handles login and registration with Firebase Authentication,
 * persists user profile to Firestore, and store session locally.
 */
export class AuthFirebaseRepoImpl implements AuthRepository {
  /**
   * Log in a user with Firebase 
   *
   * @param email - User email
   * @param password - User password
   * @returns Promise<boolean> - true if login succeeds, false otherwise
   */
  async login(email: string, password: string): Promise<boolean> {
    try {
      
      // Convert Firebase raw user → DTO → Domain
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const userDTO = FirebaseUserDTOMapper.fromFirebase(userCredential.user);
      const user: UserModel = UserMapper.fromFirebaseDTO(userDTO);
      
      // Store user session locally
      await AuthStorage.storeUser(user);
      return true;
    } catch (e) {
      console.error("Firebase login error:", e);
      return false;
    }
  }

  /**
   * Register a new user with Firebase 
   *
   * @param username - Chosen username
   * @param email - User email
   * @param phone - User phone number
   * @param password - User password
   * @returns Promise<boolean> - true if registration succeeds, false otherwise
   */
  async register(username: string, email: string, phone: string, password: string): Promise<boolean> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: username });

      // Convert Firebase raw user → DTO → Domain
      const userDTO = FirebaseUserDTOMapper.fromFirebase(userCredential.user, { username, phone });
      const user: UserModel = UserMapper.fromFirebaseDTO(userDTO);

      // Save user profile in Firestore
      await setDoc(doc(db, "users", userDTO.id), {
        username: userDTO.name,
        email: userDTO.email,
        phone: userDTO.phone,
        createdAt: serverTimestamp(),
      });

      // Store user session locally
      await AuthStorage.storeUser(user);
      return true;
    } catch (e) {
      console.error("Firebase register error:", e);
      return false;
    }
  }
}
