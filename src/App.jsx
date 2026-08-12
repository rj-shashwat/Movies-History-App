import React, { useEffect } from 'react';
import { useAuth } from './hooks/useAuth';
import { useHistory } from './hooks/useHistory';
import { useMovies } from './hooks/useMovies';

import LoginArea from './components/LoginArea';
import TopNavBar from './components/TopNavBar';
import FilterBar from './components/FilterBar';
import MovieArea from './components/MovieArea';

export default function App() {
  const {
    user, showLoginScreen, name, pass, error, isAuthChecking,
    setName, setPass, submitLoginForm, clickGoogleBtn, switchScreen, doLogout
  } = useAuth();

  const { 
    history, addToHistory, deleteHistory, clearHistory,
    watchlist, watched, toggleWatchlist, toggleWatched
  } = useHistory(user);

  const {
    search, setSearch, movies, suggestions,
    currentQuery, totalResults, sectionTitle, roadmaps,
    doSearch, searchGenre, loadMore, fetchSuggestions, goHome, loadCustomList, loadRoadmaps, loadSingleRoadmap
  } = useMovies(addToHistory, history);

  useEffect(() => {
    if (user) goHome();
  }, [user]);

  if (isAuthChecking) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <h2>Loading your session...</h2>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4">
        <LoginArea
          showLoginScreen={showLoginScreen}
          submitLoginForm={submitLoginForm}
          name={name} setName={setName}
          pass={pass} setPass={setPass}
          error={error}
          clickGoogleBtn={clickGoogleBtn}
          switchScreen={switchScreen}
        />
      </div>
    );
  }

  return (
    <div className="pb-4">
      <TopNavBar 
        user={user}
        doLogout={doLogout}
        search={search}
        setSearch={setSearch}
        fetchSuggestions={fetchSuggestions}
        doSearch={doSearch}
        history={history}
        deleteHistory={deleteHistory}
        clearHistory={clearHistory}
        suggestions={suggestions}
      />
      <FilterBar 
        goHome={goHome}
        searchGenre={searchGenre}
        watchlist={watchlist}
        watched={watched}
        loadCustomList={loadCustomList}
        loadRoadmaps={loadRoadmaps}
      />
      <MovieArea 
        sectionTitle={sectionTitle}
        movies={movies}
        totalResults={totalResults}
        loadMore={loadMore}
        currentQuery={currentQuery}
        watchlist={watchlist}
        watched={watched}
        toggleWatchlist={toggleWatchlist}
        toggleWatched={toggleWatched}
        roadmaps={roadmaps}
        loadSingleRoadmap={loadSingleRoadmap}
      />
    </div>
  );
}
