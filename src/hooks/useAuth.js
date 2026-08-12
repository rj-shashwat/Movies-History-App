import { useState, useEffect } from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';
import { loginSchema, signupSchema } from '../loginRules';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [showLoginScreen, setShowLoginScreen] = useState(true);
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  useEffect(() => {
    const authListener = onAuthStateChanged(auth, (currentUser) => {
      let loginTime = localStorage.getItem('loginTime');
      let now = new Date().getTime();
      let twelveHours = 12 * 60 * 60 * 1000;
      let isExpired = loginTime && (now - loginTime > twelveHours);

      if (currentUser) {
        if (isExpired) {
          signOut(auth);
          setUser(null);
          localStorage.removeItem('loginTime');
        } else {
          let googleUser = currentUser.displayName;
          if (googleUser === null) { googleUser = "Google User"; }
          setUser(googleUser);
        }
      } else {
        
        let mUser = localStorage.getItem('manualUser');
        if (mUser && !isExpired) {
          setUser(mUser);
        } else if (mUser && isExpired) {
          localStorage.removeItem('manualUser');
          localStorage.removeItem('loginTime');
        }
      }
      setIsAuthChecking(false);
    });
    return () => authListener();
  }, []);

  const submitLoginForm = (e) => {
    e.preventDefault();
    setError('');
    let uname = name.trim();
    let pword = pass.trim();

    try {
      if (showLoginScreen) {
        loginSchema.validateSync({ username: uname, password: pword });
      } else {
        signupSchema.validateSync({ username: uname, password: pword });
      }
    } catch (err) {
      setError(err.message);
      return;
    }

    let data = localStorage.getItem('usersDB');
    let users = {};
    if (data !== null) { users = JSON.parse(data); }

    if (showLoginScreen) {
      if (users[uname] === pword) {
        localStorage.setItem('loginTime', new Date().getTime());
        localStorage.setItem('manualUser', uname);
        setUser(uname); setName(''); setPass('');
      } else { 
        setError('Wrong username or password.'); 
      }
    } else {
      if (users[uname] !== undefined) {
        setError('Username already taken.');
      } else {
        users[uname] = pword;
        localStorage.setItem('usersDB', JSON.stringify(users));
        localStorage.setItem('loginTime', new Date().getTime());
        localStorage.setItem('manualUser', uname);
        setUser(uname); setName(''); setPass('');
      }
    }
  };

  const clickGoogleBtn = () => {
    signInWithPopup(auth, googleProvider)
      .then((res) => {
        localStorage.setItem('loginTime', new Date().getTime());
        let googleUser = res.user.displayName;
        if (googleUser === null) { googleUser = "Google User"; }
        setUser(googleUser);
      })
      .catch((err) => { setError('Google Login failed: ' + err.message); });
  };

  const switchScreen = () => { 
    setShowLoginScreen(!showLoginScreen); 
    setError(''); 
    setName(''); 
    setPass(''); 
  };

  const doLogout = () => {
    signOut(auth); 
    localStorage.removeItem('loginTime');
    localStorage.removeItem('manualUser');
    setUser(null); 
  };

  return {
    user, showLoginScreen, name, pass, error, isAuthChecking,
    setName, setPass, submitLoginForm, clickGoogleBtn, switchScreen, doLogout
  };
}
