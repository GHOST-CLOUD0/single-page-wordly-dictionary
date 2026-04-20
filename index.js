document.addEventListener("DOMContentLoaded", function () {
  const externalApi = "https://api.dictionaryapi.dev/api/v2/entries/en/";

  const searchForm = document.getElementById("searchForm");
  const wordInput = document.getElementById("wordInput");
  const resultBox = document.getElementById("resultBox");
  const favoritesList = document.getElementById("favoritesList");

  let favorites = [];

  async function fetchWord(word){
   
    wordInput.value = "";

    resultBox.innerHTML = `<p class="loading">Loading...</p>`;

    try {
      const response = await fetch(`${externalApi}${word}`);
      if (!response.ok) {
        throw new Error("Word not found");
      }
      const data = await response.json();
      displayResult(data[0]);
    } catch (error) {
      console.error(error);
      resultBox.innerHTML = `<p class="error">❌${error.message}</p>`;
    }
  
}


  function displayResult(wordData) {
    if (!wordData) return;

    dateVar = new Date().valueOf();

    const { word, phonetics, meanings } = wordData;
    const phoneticText =
      phonetics.find((p) => p.text && p.audio) || phonetics[0] || {};
    const audioUrl = phonetics.find((p) => p.audio)?.audio;
    const meaning = meanings[0]?.definitions[0]?.definition || "N/A";
    const synonymsList =
      meanings[0]?.synonyms?.length > 0
        ? meanings[0].synonyms
        : meanings[0]?.definitions[0]?.synonyms || [];
    const partOfSpeech = meanings[0]?.partOfSpeech || "N/A";
    const synonyms = synonymsList.length > 0 ? synonymsList.join(", ") : "N/A";
    const example = meanings[0]?.definitions[0]?.example || "N/A";

    resultBox.innerHTML = `
      <div class="word-header">
        <h2>${word}</h2>
        <p><strong>Phonetic:</strong> ${phoneticText.text || "N/A"}</p>
        ${audioUrl ? `<audio controls><source src="${audioUrl}"></audio>` : ""}
        
        <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>
        <p><strong>Synonyms:</strong> ${synonyms}</p>
        <p><strong>Example:</strong> ${example}</p>
      </div>
    `;

      meanings.forEach((meaning) => {
    resultBox.innerHTML += `
      <h3>${meaning.partOfSpeech}</h3>
      <ul>
        ${meaning.definitions.map((def) => `<li>${def.definition}</li>`).join("")}
      </ul>
    `;
    });
  }

  function saveFavorite(word) {
    if (!favorites.includes(word)) {
      favorites.push(word);
      updateFavorites();
    }
  }

  function updateFavorites() {
    favoritesList.innerHTML = favorites
      .map((fav) => `<li class="favorite-item">${fav}</li>`)
      .join("");
  }

  searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const word = wordInput.value.trim();
  if (word) {
  const data = await fetchWord(word);
  if (data && Array.isArray(data) && data.length > 0) {
    displayResult(data[0]);
  }
  wordInput.value = "";
  }
  });
});
