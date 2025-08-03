// src/services/authService.ts
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

// Kullanıcı kaydı
export const registerUser = async (email: string, password: string, username: string) => {
  try {
    // Firebase'de kullanıcı oluştur
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Kullanıcı adını güncelle
    await updateProfile(user, {
      displayName: username
    });

    // Firestore'da kullanıcı belgesi oluştur
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      username: username,
      createdAt: new Date().toISOString(),
      level: 1,
      xp: 0,
      streak: 0
    });

    return { success: true, user };
  } catch (error: any) {
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Kullanıcı girişi
export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error: any) {
    let errorMessage = 'Giriş başarısız oldu.';
    
    // Hata mesajlarını Türkçeleştir
    if (error.code === 'auth/user-not-found') {
      errorMessage = 'Bu e-posta adresi kayıtlı değil.';
    } else if (error.code === 'auth/wrong-password') {
      errorMessage = 'Hatalı şifre.';
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Geçersiz e-posta adresi.';
    }
    
    return { success: false, error: errorMessage };
  }
};

// Çıkış yap
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};