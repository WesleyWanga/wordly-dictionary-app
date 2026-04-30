document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("word-input");
  const errorMessage = document.getElementById("error-message");

  const wordTitle = document.getElementById("word-title");
  const phonetic = document.getElementById("phonetic");
  const definition = document.getElementById("definition");
  const example = document.getElementById("example");
  const synonyms = document.getElementById("synonyms");
  const audio = document.getElementById("audio");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const word = input.value.trim();

    if (!word) {
      errorMessage.textContent = "Please enter a word.";
      return;
    }

    fetchWord(word);
  });

  function fetchWord(word) {
    errorMessage.textContent = "";

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then(res => {
        if (!res.ok) throw new Error("Word not found");
        return res.json();
      })
      .then(data => displayWord(data[0]))
      .catch(() => {
        errorMessage.textContent = "Word not found. Try another word.";
        clearResults();
      });
  }

  function displayWord(data) {
    wordTitle.textContent = data.word;

    phonetic.textContent = data.phonetic || "No pronunciation available";

    const meaning = data.meanings[0];

    definition.textContent = "Definition: " + meaning.definitions[0].definition;

    example.textContent = meaning.definitions[0].example
      ? "Example: " + meaning.definitions[0].example
      : "No example available";

    synonyms.textContent = meaning.synonyms.length
      ? "Synonyms: " + meaning.synonyms.join(", ")
      : "No synonyms available";

    const audioSrc = data.phonetics.find(p => p.audio)?.audio;

    if (audioSrc) {
      audio.src = audioSrc;
      audio.style.display = "block";
    } else {
      audio.style.display = "none";
    }
  }

  function clearResults() {
    wordTitle.textContent = "";
    phonetic.textContent = "";
    definition.textContent = "";
    example.textContent = "";
    synonyms.textContent = "";
    audio.src = "";
  }
});