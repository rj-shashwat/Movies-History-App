import React from 'react';

export default function FilterBar({ goHome, searchGenre, watchlist, watched, loadCustomList, loadRoadmaps }) {
  return (
    <div className="w-100 py-2 mb-4 d-flex flex-column align-items-center gap-3">
      <div 
        className="d-inline-flex justify-content-center gap-2 flex-wrap align-items-center px-3 py-2 shadow-sm" 
        style={{ backgroundColor: '#2a2d30', borderRadius: '12px', border: '1px solid #495057' }}
      >
        <button className="btn btn-outline-light btn-sm px-3" onClick={goHome}>
          🏠 Home
        </button>
        <button className="btn btn-outline-info btn-sm px-3" onClick={() => loadCustomList('Watch Wishlist', watchlist)}>
          🔖 Watchlist ({watchlist ? watchlist.length : 0})
        </button>
        <button className="btn btn-outline-success btn-sm px-3" onClick={() => loadCustomList('Watched Already', watched)}>
          ⭐ Watched ({watched ? watched.length : 0})
        </button>
        <button className="btn btn-outline-secondary text-light btn-sm px-3" onClick={loadRoadmaps}>
          🗺️ Roadmap
        </button>
        
      </div>

      <div 
        className="d-inline-flex justify-content-center gap-2 flex-wrap align-items-center px-3 py-2 shadow-sm" 
        style={{ backgroundColor: '#2a2d30', borderRadius: '12px', border: '1px solid #495057' }}
      >
        <select 
          className="form-select form-select-sm bg-dark text-warning border-secondary" 
          style={{ width: 'auto', minWidth: '180px', cursor: 'pointer', fontWeight: 'bold' }}
          onChange={(e) => { 
            if(e.target.value) {
              searchGenre(e.target.value); 
              e.target.value = ''; // Reset select after clicking
            }
          }}
          defaultValue=""
        >
          <option value="" disabled>🎬 Genre</option>
          <option value="Action">🔥 Action</option>
          <option value="Comedy">😂 Comedy</option>
          <option value="Horror">👻 Horror</option>
          <option value="Sci-Fi">🚀 Sci-Fi</option>
          <option value="Crime">🕵️ Crime</option>
          <option value="Anime">🌸 Anime</option>
          <option value="Drama">🎭 Drama</option>
          <option value="Music">🎵 Music</option>
          <option value="Sports">⚽ Sports</option>
          <option value="History">📜 History</option>
        </select>

        <select 
          className="form-select form-select-sm bg-dark text-info border-secondary ms-2" 
          style={{ width: 'auto', minWidth: '150px', cursor: 'pointer', fontWeight: 'bold' }}
          onChange={(e) => { 
            if(e.target.value) {
              searchGenre(e.target.value); 
              e.target.value = '';
            }
          }}
          defaultValue=""
        >
          <option value="" disabled>📅 Year</option>
          <option value="2026">🔮 2026</option>
          <option value="2025">🚀 2025</option>
          <option value="2024">✨ 2024</option>
          <option value="2023">🌟 2023</option>
          <option value="2022">💫 2022</option>
        </select>
      </div>
    </div>
  );
}
