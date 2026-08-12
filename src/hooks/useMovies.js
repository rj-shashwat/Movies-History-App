import { useState, useRef, useEffect } from 'react';
import { fixTypo } from '../spellChecker';
import { genreIds } from '../genreIds';
import { roadmaps } from '../roadmaps';

const suggestedIds = [
  'tt1375666', 'tt0816692', 'tt0468569', 'tt4154796', 'tt0133093',
  'tt0120737', 'tt0111161', 'tt1745960', 'tt6751668', 'tt9362722',
  'tt0137523', 'tt0109830', 'tt0080684', 'tt0167260', 'tt0068646',
  'tt0110912', 'tt0167261', 'tt1856101', 'tt0482571', 'tt2380307',
  'tt0076759', 'tt0245429', 'tt0114369', 'tt0120815', 'tt0038650',
  'tt0102926', 'tt0364569', 'tt0993846', 'tt0086190', 'tt1853728',
  'tt0088763', 'tt0054215', 'tt4633694', 'tt0047478', 'tt0078748',
  'tt0209144', 'tt0057012', 'tt0064116', 'tt7286456', 'tt0050083',
  'tt0082971', 'tt0172495', 'tt0407887', 'tt0120689', 'tt0108052',
  'tt2015381', 'tt0317248', 'tt4154756', 'tt0903747', 'tt1345836',
];

export function useMovies(addToHistory, history) {
  const [search, setSearch] = useState('');
  const [movies, setMovies] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [baseSuggestions, setBaseSuggestions] = useState([]);
  const [currentQuery, setCurrentQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [sectionTitle, setSectionTitle] = useState('Suggested Movies');
  const [searchPool, setSearchPool] = useState([]);
  const [customListIds, setCustomListIds] = useState([]);
  const typingTimer = useRef(null);

  useEffect(() => {
    fetch('/movies.json')
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          setBaseSuggestions(data.map(m => m.title));
        }
      })
      .catch(() => {});
  }, []);

  const fetchByIds = (idList, callback) => {
    let apiKey = 'a9118a3a';
    let movieRequests = [];
    for (let i = 0; i < idList.length; i++) {
      let detailUrl = 'https://www.omdbapi.com/?i=' + idList[i] + '&apikey=' + apiKey;
      movieRequests.push(fetch(detailUrl).then(r => r.json()));
    }
    Promise.all(movieRequests).then(details => {
      let validMovies = [];
      for (let i = 0; i < details.length; i++) {
        if (details[i].Response !== 'False' && details[i].Title) {
          validMovies.push(details[i]);
        }
      }
      callback(validMovies);
    }).catch(err => console.log('Error fetching movies:', err));
  };

  const goHome = () => {
    setSearch(''); setSuggestions([]); setMovies([]); setSearchPool([]);
    setSectionTitle('Suggested Movies'); setCurrentQuery('suggested'); setCurrentPage(1);
    setTotalResults(suggestedIds.length);
    
    // Shuffle the global array in place so loadMore() pages correctly
    for (let i = suggestedIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [suggestedIds[i], suggestedIds[j]] = [suggestedIds[j], suggestedIds[i]];
    }
    
    let firstBatch = suggestedIds.slice(0, 12);
    fetchByIds(firstBatch, (details) => { setMovies(details); });
  };

  const loadCustomList = (title, idList) => {
    setSearch(''); setSuggestions([]); setMovies([]); setSearchPool([]);
    setSectionTitle(title);
    setCurrentQuery('custom_' + title);
    setCurrentPage(1);
    setTotalResults(idList.length);
    setCustomListIds(idList);
    let firstBatch = idList.slice(0, 12);
    fetchByIds(firstBatch, (details) => { setMovies(details); });
  };

  const loadRoadmaps = () => {
    setSearch(''); setSuggestions([]); setMovies([]); setSearchPool([]);
    setSectionTitle('Available Roadmaps');
    setCurrentQuery('roadmaps');
    setCurrentPage(1);
    setTotalResults(roadmaps.length);
  };

  const loadSingleRoadmap = (id) => {
    let rmap = roadmaps.find(r => r.id === id);
    if (!rmap) return;
    setSearch(''); setSuggestions([]); setMovies([]); setSearchPool([]);
    setSectionTitle(rmap.title);
    setCurrentQuery('roadmap_' + id);
    setCurrentPage(1);
    setTotalResults(rmap.items.length);
    setCustomListIds(rmap.items);
    let firstBatch = rmap.items.slice(0, 12);
    fetchByIds(firstBatch, (details) => { setMovies(details); });
  };

  const searchGenre = (genre) => { 
    setSearch(''); setSuggestions([]); setMovies([]); setSearchPool([]);
    
    if (genreIds[genre]) {
      let gIds = genreIds[genre];
      for (let i = gIds.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [gIds[i], gIds[j]] = [gIds[j], gIds[i]];
      }

      setSectionTitle(genre + ' Movies');
      setCurrentQuery('genre_' + genre);
      setCurrentPage(1);
      setTotalResults(gIds.length);
      
      let firstBatch = gIds.slice(0, 12);
      fetchByIds(firstBatch, (details) => { setMovies(details); });
    } else {
      doSearch(genre); 
    }
  };

  const loadMore = () => {
    let nextPage = currentPage + 1;
    setCurrentPage(nextPage);

    if (currentQuery === 'suggested') {
      let start = nextPage * 12 - 12;
      let nextBatch = suggestedIds.slice(start, start + 12);
      if (nextBatch.length > 0) {
        fetchByIds(nextBatch, (details) => { setMovies(prev => [...prev, ...details]); });
      }
      return;
    }

    if (currentQuery.startsWith('genre_')) {
      let genreName = currentQuery.split('_')[1];
      let gIds = genreIds[genreName];
      let start = nextPage * 12 - 12;
      let nextBatch = gIds.slice(start, start + 12);
      if (nextBatch.length > 0) {
        fetchByIds(nextBatch, (details) => { setMovies(prev => [...prev, ...details]); });
      }
      return;
    }

    if (currentQuery.startsWith('custom_') || currentQuery.startsWith('roadmap_')) {
      let start = nextPage * 12 - 12;
      let nextBatch = customListIds.slice(start, start + 12);
      if (nextBatch.length > 0) {
        fetchByIds(nextBatch, (details) => { setMovies(prev => [...prev, ...details]); });
      }
      return;
    }

    if (searchPool.length > 0) {
      let start = nextPage * 12 - 12;
      let nextBatch = searchPool.slice(start, start + 12).map(m => m.imdbID);
      if (nextBatch.length > 0) {
        fetchByIds(nextBatch, (details) => { setMovies(prev => [...prev, ...details]); });
      }
    }
  };

  const doSearch = (val) => {
    let word = val;
    if (typeof val !== 'string') { word = search; }
    let cleanWord = word.trim().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-');
    if (cleanWord === '') return;

    fetch('/movies.json')
      .then(res => res.json())
      .then(localData => {
        let fixedWord = fixTypo(cleanWord, localData);
        if (fixedWord === null) return;

        setSearch(fixedWord);
        let apiKey = 'a9118a3a';
        
        let p1 = fetch('https://www.omdbapi.com/?s=' + encodeURIComponent(fixedWord) + '&page=1&apikey=' + apiKey).then(r => r.json());
        let p2 = fetch('https://www.omdbapi.com/?s=' + encodeURIComponent(fixedWord) + '&page=2&apikey=' + apiKey).then(r => r.json());
        let p3 = fetch('https://www.omdbapi.com/?s=' + encodeURIComponent(fixedWord) + '&page=3&apikey=' + apiKey).then(r => r.json());

        Promise.all([p1, p2, p3])
          .then(results => {
            let combinedSearch = [];
            results.forEach(data => {
              if (data.Response === 'True' && data.Search) {
                combinedSearch.push(...data.Search);
              }
            });

            if (combinedSearch.length > 0) {
              combinedSearch.sort((a, b) => {
                let yearA = parseInt(a.Year.replace(/[^0-9]/g, '')) || 0;
                let yearB = parseInt(b.Year.replace(/[^0-9]/g, '')) || 0;
                return yearB - yearA;
              });

              setTotalResults(combinedSearch.length);
              setSearchPool(combinedSearch);
              setCurrentQuery(fixedWord); 
              setCurrentPage(1);
              setSectionTitle('Results for "' + fixedWord + '"');
              
              let firstBatch = combinedSearch.slice(0, 12).map(m => m.imdbID);
              fetchByIds(firstBatch, (details) => { setMovies(details); });
            } else {
              setMovies([]); setTotalResults(0); setSearchPool([]);
              setSectionTitle('No results for "' + fixedWord + '"');
            }

            addToHistory(fixedWord);
          })
          .catch(err => { console.log('API Error:', err); setMovies([]); });
      })
      .catch(err => console.log('Error reading local json:', err));
  };

  const fetchSuggestions = (typed) => {
    if (typingTimer.current) { clearTimeout(typingTimer.current); }
    let cleaned = typed.trim().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-');
    if (cleaned.length < 2) { setSuggestions([]); return; }
    typingTimer.current = setTimeout(() => {
      let apiKey = 'a9118a3a';
      let url = 'https://www.omdbapi.com/?s=' + encodeURIComponent(cleaned) + '&apikey=' + apiKey;
      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data.Response === 'True' && data.Search) {
            let titles = [];
            for (let i = 0; i < data.Search.length; i++) {
              let t = data.Search[i].Title;
              if (history.indexOf(t) === -1 && titles.indexOf(t) === -1) { titles.push(t); }
            }
            setSuggestions(titles);
          } else { setSuggestions([]); }
        })
        .catch(() => setSuggestions([]));
    }, 400);
  };

  return {
    search, setSearch, movies, setMovies, suggestions: [...new Set([...baseSuggestions, ...suggestions])], setSuggestions,
    currentQuery, currentPage, totalResults, sectionTitle, searchPool, roadmaps,
    doSearch, searchGenre, loadMore, fetchSuggestions, goHome, loadCustomList, loadRoadmaps, loadSingleRoadmap
  };
}
