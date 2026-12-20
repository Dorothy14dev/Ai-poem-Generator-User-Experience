function displayPoem(response) {
  console.log("Poem generated");

  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 50,
    cursor: "",
  });
}

function generatePoem(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#user-instructions");
  let apiKey = `a16ob917f988d0b7fd435d6b9d4a73ft`;
  let prompt = `Generate an African poem about ${instructionsInput.value}`;
  let context = `You are a traditional poem expert who writes short, motivational and inspirational poems. Generate a four-line poem in basic HTML and follow the user's instructions.Sign the poem with <br> <strong>SheCodes AI</strong> </br>at the end of the poem not at the begining.`;

  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let poemElement = document.querySelector("#poem");

  poemElement.classList.remove("hidden");
  poemElement.innerHTML =
    poemElement.innerHTML = `<div class="generating">⌛Generating an African poem about ${instructionsInput.value}</div>`;

  console.log("Generating African poem");
  console.log("Prompt:", prompt);
  console.log("Context:", context);

  axios.get(apiURL).then(displayPoem);
}

let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
