import { UserModel } from "@domain/models/UserModel";
import { AuthRepository } from "@domain/repositories/AuthRepository";
import { auth, db } from "@shared/config/firebase_config";
import { AuthStorage } from "@shared/helpers/AuthStorage";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export class AuthFirebaseRepoImpl implements AuthRepository {
  async login(email: string, password: string): Promise<boolean> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      const user: UserModel = {
        id: userCredential.user.uid,
        name: userCredential.user.displayName ?? "",
        email: userCredential.user.email ?? "",
        phone: userCredential.user.phoneNumber ?? "",
      };

      await AuthStorage.storeUser(user)
      return true;
    } catch (e) {
      console.error("Firebase login error:", e);
      return false;
    }
  }

  async register(username: string, email: string, phone: string, password: string): Promise<boolean> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCredential.user, { displayName: username });

      await setDoc(doc(db, "users", userCredential.user.uid), {
        username,
        email,
        phone,
        createdAt: serverTimestamp(),
      });

      const user: UserModel = {
        id: userCredential.user.uid,
        name: username,
        email,
        phone,
      };

      await AuthStorage.storeUser(user); 
      return true;
    } catch (e) {
      console.error("Firebase register error:", e);
      return false;
    }
  }
}
