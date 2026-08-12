import React, { useEffect, useRef } from 'react';
import MovieBox from './MovieBox';
import NoResults from './NoResults';

export default function MovieArea({ 
  sectionTitle, movies, totalResults, loadMore, currentQuery,
  watchlist, watched, toggleWatchlist, toggleWatched,
  roadmaps, loadSingleRoadmap
}) {
  const isCustomListEmpty = 
    (currentQuery === 'custom_Watch Wishlist' && watchlist && watchlist.length === 0) ||
    (currentQuery === 'custom_Watched Already' && watched && watched.length === 0);
    
  const isRoadmapView = currentQuery && currentQuery.startsWith('roadmap_');

  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [observerTarget, loadMore]);

  return (
    <div className="container mt-4">
      <h4 className="text-light mb-3">{sectionTitle}</h4>
      
      {currentQuery === 'roadmaps' ? (
        <div className="row">
          {roadmaps && roadmaps.map(rmap => (
            <div key={rmap.id} className="col-12 col-md-6 col-lg-4 mb-4">
              <div 
                className="card bg-dark border-secondary h-100 shadow" 
                style={{ cursor: 'pointer', overflow: 'hidden', borderRadius: '12px' }}
                onClick={() => loadSingleRoadmap(rmap.id)}
              >
                <img 
                  src={rmap.image} 
                  className="card-img-top" 
                  alt={rmap.title} 
                  style={{ objectFit: 'cover', height: '250px', width: '100%' }} 
                />
                <div className="card-body">
                  <h5 className="card-title text-light">{rmap.title}</h5>
                  <p className="card-text text-light opacity-75 small">{rmap.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="row">
        <NoResults 
          isCustomListEmpty={isCustomListEmpty} 
          moviesLength={movies.length} 
          totalResults={totalResults} 
          currentQuery={currentQuery} 
        />
        
        {!isCustomListEmpty && movies.length > 0 && movies.map(movie => (
          isRoadmapView ? (
            <div key={movie.imdbID} className="col-12 col-md-10 col-lg-8 mx-auto mb-2">
              <div className="d-flex align-items-center bg-dark border border-secondary p-3 shadow-sm" style={{ borderRadius: '8px' }}>
                <input 
                  type="checkbox" 
                  className="form-check-input me-3 mt-0" 
                  style={{ width: '25px', height: '25px', cursor: 'pointer' }}
                  checked={watched && watched.includes(movie.imdbID)}
                  onChange={() => toggleWatched(movie.imdbID)}
                />
                <div className="flex-grow-1">
                  <h5 className={`m-0 ${watched && watched.includes(movie.imdbID) ? 'text-secondary text-decoration-line-through' : 'text-light'}`}>
                    {movie.Title} <span className="text-secondary fs-6 ms-2">({movie.Year})</span>
                  </h5>
                </div>
                <img 
                  src={movie.Poster !== 'N/A' ? movie.Poster : '/spiderman-placeholder.png'} 
                  alt={movie.Title} 
                  style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} 
                />
              </div>
            </div>
          ) : (
            <MovieBox 
              key={movie.imdbID} 
              movie={movie} 
              watchlist={watchlist}
              watched={watched}
              toggleWatchlist={toggleWatchlist}
              toggleWatched={toggleWatched}
            />
          )
        ))}
      </div>

          {movies.length > 0 && movies.length < totalResults ? (
            <div ref={observerTarget} className="text-center my-4 py-3">
              <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-light opacity-50 mt-3 small">Loading more movies... ({movies.length} of {totalResults})</p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
