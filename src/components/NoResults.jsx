import React from 'react';

export default function NoResults({ isCustomListEmpty, moviesLength, totalResults, currentQuery }) {
  if (isCustomListEmpty) {
    return (
      <div className="col-12 text-center mt-5">
        <h3 className="text-light opacity-50">Not added Yet :(</h3>
      </div>
    );
  }

  if (moviesLength === 0) {
    if (totalResults === 0 && currentQuery && currentQuery.startsWith('custom_')) {
      return (
        <div className="col-12 text-center mt-5">
          <h3 className="text-light opacity-50">Not added Yet :(</h3>
        </div>
      );
    }
    
    return (
      <div className="col-12 text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-light opacity-75">Loading Movies...</p>
      </div>
    );
  }

  return null;
}
