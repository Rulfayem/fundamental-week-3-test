// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

// Put your code/answer below here ⬇️

async function getJoke() {
  //fetching data from api and converting into json
  const response = await fetch(
    'https://official-joke-api.appspot.com/random_joke'
  );
  const jsonResponse = await response.json();
  const wantsJoke = prompt(
    'Do you want to hear a joke? Answer (yes) or (no). '
    //prompting user to choose if they want a joke or not
  );

  if (wantsJoke == 'yes') {
    //idk how to ignore capitalization
    //if they do want a joke
    console.log(
      `Setup: ${jsonResponse.setup}\nPunchline: ${jsonResponse.punchline}`
    );
  } else if (wantsJoke == 'no') {
    //idk how to ignore capitalization
    //if they dont want a joke
    console.log('Maybe next time!');
  }
  //if they respond with an invalid answer
  else {
    console.log("You didn't input a valid response.");
  }
}

getJoke();

// Put your code/answer above here ⬆️
