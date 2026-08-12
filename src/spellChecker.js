
export function checkWordDiff(a, b) {
  let matrix = [];
  for (let i = 0; i <= a.length; i++) {
    matrix[i] = [];
    for (let j = 0; j <= b.length; j++) {
      if (i === 0) { matrix[i][j] = j; }
      else if (j === 0) { matrix[i][j] = i; }
      else if (a[i - 1] === b[j - 1]) { matrix[i][j] = matrix[i - 1][j - 1]; }
      else {
        matrix[i][j] = 1 + Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]);
      }
    }
  }
  return matrix[a.length][b.length];
}

export function fixTypo(rawWord, localData) {
  
  let cleanWord = rawWord.trim().replace(/\s+/g, ' ').replace(/\s*-\s*/g, '-');
  if (cleanWord === '') return null;

  let wordsArr = cleanWord.split(' ');
  for (let i = 0; i < wordsArr.length; i++) {
    wordsArr[i] = wordsArr[i].charAt(0).toUpperCase() + wordsArr[i].slice(1).toLowerCase();
  }
  let finalWord = wordsArr.join(' ');
  let fixedWord = finalWord;

  if (finalWord.length >= 3) {
    let typed = finalWord.toLowerCase().replace(/[-\s]/g, '');
    let lowestDiff = 99;
    let bestWord = null;

    for (let i = 0; i < localData.length; i++) {
      let titleStr = localData[i].title;
      let titleClean = titleStr.toLowerCase().replace(/[-\s]/g, '');
      let dist = checkWordDiff(typed, titleClean);

      if (dist < lowestDiff) {
        lowestDiff = dist;
        bestWord = titleStr;
      }

      let tagsArr = localData[i].tags.split(',');
      for (let t = 0; t < tagsArr.length; t++) {
        let tagStr = tagsArr[t].trim();
        let tagClean = tagStr.toLowerCase().replace(/[-\s]/g, '');
        let tagDist = checkWordDiff(typed, tagClean);
        
        if (tagDist < lowestDiff) {
          lowestDiff = tagDist;
          
          bestWord = tagStr.split(/\s|-/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('-');
          if (tagStr.includes(' ')) {
             bestWord = bestWord.replace(/-/g, ' '); 
          }
        }
      }
    }

    let maxAllowed = Math.max(2, Math.floor(typed.length * 0.3));
    
    if (bestWord !== null && lowestDiff > 0 && lowestDiff <= maxAllowed) {

      let typedHasNumber = /\d/.test(typed);
      let matchHasNumber = /\d/.test(bestWord);
      
      if (typedHasNumber && !matchHasNumber) {
        
      } else {
        fixedWord = bestWord;
        
        if (fixedWord.toLowerCase() === 'spider-man' || fixedWord.toLowerCase() === 'spiderman') {
          fixedWord = 'Spider-Man';
        }
      }
    }
  }

  return fixedWord;
}
