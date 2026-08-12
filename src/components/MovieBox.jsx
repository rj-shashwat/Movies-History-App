import React, { useState } from 'react';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export default function MovieBox({ movie, watchlist, watched, toggleWatchlist, toggleWatched }) {
  const [isExpanded, setIsExpanded] = useState(false);

  let inWatchlist = watchlist && watchlist.includes(movie.imdbID);
  let inWatched = watched && watched.includes(movie.imdbID);

  const handleWatchlist = (e) => {
    e.stopPropagation();
    toggleWatchlist(movie.imdbID);
  };

  const handleWatched = (e) => {
    e.stopPropagation();
    toggleWatched(movie.imdbID);
  };

  return (
    <>
      <div className="col-6 col-sm-4 col-md-3 col-lg-2 mb-4 px-2">
        <div 
          className="card bg-dark border-secondary h-100 shadow position-relative" 
          style={{ cursor: 'pointer', overflow: 'hidden', borderRadius: '8px' }}
          onClick={() => setIsExpanded(true)}
        >
          <img 
            src={movie.Poster !== 'N/A' ? movie.Poster : '/spiderman-placeholder.png'} 
            className="card-img-top" 
            alt={movie.Title} 
            style={{ objectFit: 'cover', aspectRatio: '2/3', width: '100%' }} 
            onError={(e) => { e.target.onerror = null; e.target.src = '/spiderman-placeholder.png'; }}
          />
          
          <div className="position-absolute top-0 end-0 p-2 d-flex" style={{ zIndex: 10, gap: '5px' }}>
            <button 
              className={`btn btn-sm ${inWatchlist ? 'btn-info' : 'btn-dark opacity-75'}`} 
              onClick={handleWatchlist}
              title="Add to Watchlist"
              style={{ fontSize: '1.2rem', padding: '2px', border: '1px solid #0dcaf0' }}
            >
              {inWatchlist ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
            </button>

            <button 
              className={`btn btn-sm ${inWatched ? 'btn-success' : 'btn-dark opacity-75'}`} 
              onClick={handleWatched}
              title="Mark as Watched"
              style={{ fontSize: '1.2rem', padding: '2px', border: '1px solid #198754' }}
            >
              {inWatched ? <StarIcon fontSize="small" /> : <StarBorderIcon fontSize="small" />}
            </button>
          </div>

          <div className="card-body p-2 d-flex align-items-center justify-content-center" style={{ background: '#1a1d20' }}>
            <h6 className="card-title text-light m-0 text-center" style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {movie.Title}
            </h6>
          </div>
        </div>
      </div>

      <Modal open={isExpanded} onClose={() => setIsExpanded(false)}>
        <Box sx={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          width: '90%', maxWidth: 800, bgcolor: '#212529', color: 'white', p: 0,
          borderRadius: 2, outline: 'none', boxShadow: 24, overflow: 'hidden'
        }}>
          <div className="row g-0">
            <div className="col-md-5">
              <img 
                src={movie.Poster !== 'N/A' ? movie.Poster : '/spiderman-placeholder.png'} 
                className="img-fluid h-100 w-100" 
                alt={movie.Title} 
                style={{ objectFit: 'cover', minHeight: '400px' }} 
              />
            </div>
            <div className="col-md-7 position-relative">
              <IconButton 
                onClick={() => setIsExpanded(false)} 
                sx={{ position: 'absolute', top: 8, right: 8, color: 'white', zIndex: 10, bgcolor: 'rgba(0,0,0,0.5)' }}
              >
                <CloseIcon />
              </IconButton>
              
              <div className="card-body p-4 h-100 overflow-auto" style={{ maxHeight: '80vh' }}>
                <h3 className="card-title text-light mb-2 pe-4">{movie.Title}</h3>
                <div className="mb-3">
                  <span className="badge bg-warning text-dark me-2 fs-6">{movie.imdbRating}</span>
                  <span className="badge bg-secondary me-2 fs-6">{movie.Year}</span>
                  <span className="badge bg-secondary fs-6">{movie.Runtime}</span>
                </div>
                
                <p className="card-text text-light opacity-75 mb-4" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  {movie.Plot}
                </p>
                
                <table className="table table-dark table-sm mb-0">
                  <tbody>
                    <tr><td className="text-warning border-0" style={{ width: '100px' }}>Genre</td><td className="border-0">{movie.Genre}</td></tr>
                    <tr><td className="text-warning border-0">Director</td><td className="border-0">{movie.Director}</td></tr>
                    <tr><td className="text-warning border-0">Cast</td><td className="border-0">{movie.Actors}</td></tr>
                    <tr><td className="text-warning border-0">Language</td><td className="border-0">{movie.Language}</td></tr>
                    <tr><td className="text-warning border-0">Box Office</td><td className="border-0">{movie.BoxOffice}</td></tr>
                    <tr><td className="text-warning border-0">Awards</td><td className="border-0">{movie.Awards}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
    </>
  );
}
