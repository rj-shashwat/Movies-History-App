import React, { useRef } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';

const myTheme = createTheme({ palette: { mode: 'dark' } });


export default function TopNavBar({ 
  user, search, setSearch, history, 
  clearHistory, suggestions, fetchSuggestions, 
  doSearch, deleteHistory, doLogout
}) {
  const debounceTimer = useRef(null);

  let dropdownList = [];
  for (let i = 0; i < history.length; i++) {
    dropdownList.push(history[i]);
  }
  for (let i = 0; i < suggestions.length; i++) {
    if (dropdownList.indexOf(suggestions[i]) === -1) {
      dropdownList.push(suggestions[i]);
    }
  }

  let predictedText = '';
  if (search && search.trim() !== '') {
    let match = dropdownList.find(opt => opt.toLowerCase().startsWith(search.toLowerCase()));
    if (match) {
      predictedText = search + match.substring(search.length);
    }
  }

  return (
    <nav className="navbar navbar-dark px-4 py-3 d-flex justify-content-between align-items-start">
      <h1 className="navbar-brand m-0 fs-3 text-primary fw-bold mt-1">MOVIES HISTORY</h1>
      <div className="flex-grow-1 mx-4" style={{ maxWidth: '500px' }}>
        <ThemeProvider theme={myTheme}>
          <div className="position-relative">
            <div className="d-flex w-100 align-items-center">
              <div className="flex-grow-1 position-relative">
                
                {/* GREY OUT PREDICTION TEXT OVERLAY */}
                {predictedText && (
                  <div 
                    className="position-absolute w-100 h-100 d-flex align-items-center"
                    style={{ 
                      zIndex: 0, 
                      paddingLeft: '14px', 
                      pointerEvents: 'none',
                      top: 0, left: 0
                    }}
                  >
                    <span style={{ visibility: 'hidden', whiteSpace: 'pre' }}>{search}</span>
                    <span style={{ color: '#6c757d', whiteSpace: 'pre' }}>
                      {predictedText.substring(search.length)}
                    </span>
                  </div>
                )}

                <Autocomplete
                  freeSolo
                  fullWidth
                  options={dropdownList}
                  inputValue={search}
                  onInputChange={(e, val) => { 
                    if (val !== null) {
                      setSearch(val);
                      if (debounceTimer.current) {
                        clearTimeout(debounceTimer.current);
                      }
                      debounceTimer.current = setTimeout(() => {
                        fetchSuggestions(val);
                      }, 300);
                    }
                  }}
                  onChange={(e, val) => { 
                    if (val !== null) {
                      setSearch(val);
                      doSearch(val);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Tab') {
                      if (predictedText && predictedText !== search) {
                        e.preventDefault();
                        setSearch(predictedText);
                      }
                    } else if (e.key === 'Enter') {
                      e.preventDefault();
                      doSearch(search);
                    }
                  }}
                  renderOption={(props, option) => {
                    let k = props.key;
                    let rest = { ...props };
                    delete rest.key;
                    let histIdx = history.indexOf(option);
                    let isFromHistory = histIdx !== -1;

                    return (
                      <li key={k} {...rest} className="d-flex justify-content-between align-items-center w-100 px-3 py-2 border-bottom border-secondary border-opacity-25" style={{ cursor: 'pointer' }}>
                        <span>
                          {isFromHistory ? (
                            <AccessTimeIcon fontSize="small" className="me-2" style={{ opacity: 0.6 }} />
                          ) : (
                            <SearchIcon fontSize="small" className="me-2" style={{ opacity: 0.6 }} />
                          )}
                          {option}
                        </span>
                        {isFromHistory ? (
                          <button
                            className="btn btn-sm text-danger py-0 px-1 d-flex align-items-center"
                            onMouseDown={(e) => { e.stopPropagation(); e.preventDefault(); }}
                            onClick={(e) => deleteHistory(e, histIdx)}
                            style={{ border: 'none', background: 'transparent' }}
                            title="Remove from history"
                          >
                            <CloseIcon fontSize="small" />
                          </button>
                        ) : null}
                      </li>
                    );
                  }}
                  renderInput={(params) => (
                    <TextField 
                      {...params} 
                      label="Search Movies..." 
                      variant="outlined" 
                      size="small"
                      InputProps={{
                        ...params.InputProps,
                        style: { backgroundColor: 'transparent' }
                      }}
                    />
                  )}
                />
              </div>
              <button className="btn btn-primary ms-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', padding: 0 }} onClick={() => doSearch(search)} title="Search">
                <SearchIcon />
              </button>
              
              {history.length > 0 ? (
                <button className="btn btn-outline-danger ms-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', padding: 0 }} onClick={clearHistory} title="Clear History">
                  <DeleteIcon />
                </button>
              ) : null}
            </div>
          </div>
        </ThemeProvider>
      </div>

      <div className="mt-1">
        <span className="text-light me-3">Hi, <strong>{user.split(' ')[0]}</strong>!</span>
        <button className="btn btn-outline-danger btn-sm" onClick={doLogout}>Logout</button>
      </div>
    </nav>
  );
}
