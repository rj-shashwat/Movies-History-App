import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export function useHistory(user) {
  const [history, setHistory] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [watched, setWatched] = useState([]);

  useEffect(() => {
    if (user !== null) {
      getDoc(doc(db, "users", user)).then((dbResult) => {
        if (dbResult.exists()) {
          const data = dbResult.data();
          if (data.history) setHistory(data.history);
          if (data.watchlist) setWatchlist(data.watchlist);
          if (data.watched) setWatched(data.watched);
        } else {
          setHistory([]); setWatchlist([]); setWatched([]);
        }
      }).catch(err => console.log('Error reading database:', err));
    } else {
      setHistory([]); setWatchlist([]); setWatched([]);
    }
  }, [user]);

  const addToHistory = (newSearch) => {
    let newHistory = [];
    for (let i = 0; i < history.length; i++) {
      if (history[i] !== newSearch) { 
        newHistory.push(history[i]); 
      }
    }
    newHistory.unshift(newSearch);
    if (newHistory.length > 10) { 
      newHistory = newHistory.slice(0, 10); 
    }
    setHistory(newHistory);
    setDoc(doc(db, "users", user), { history: newHistory }, { merge: true });
  };

  const deleteHistory = (e, idx) => {
    e.stopPropagation(); 
    e.preventDefault();
    let temp = [];
    for (let i = 0; i < history.length; i++) { 
      if (i !== idx) { 
        temp.push(history[i]); 
      } 
    }
    setHistory(temp);
    setDoc(doc(db, "users", user), { history: temp }, { merge: true });
  };

  const clearHistory = () => {
    setHistory([]);
    setDoc(doc(db, "users", user), { history: [] }, { merge: true });
  };

  const toggleWatchlist = (imdbID) => {
    let newList = [...watchlist];
    if (newList.includes(imdbID)) {
      newList = newList.filter(id => id !== imdbID);
    } else {
      newList.push(imdbID);
    }
    setWatchlist(newList);
    setDoc(doc(db, "users", user), { watchlist: newList }, { merge: true });
  };

  const toggleWatched = (imdbID) => {
    let newList = [...watched];
    if (newList.includes(imdbID)) {
      newList = newList.filter(id => id !== imdbID);
    } else {
      newList.push(imdbID);
    }
    setWatched(newList);
    setDoc(doc(db, "users", user), { watched: newList }, { merge: true });
  };

  return { 
    history, setHistory, addToHistory, deleteHistory, clearHistory,
    watchlist, watched, toggleWatchlist, toggleWatched
  };
}
