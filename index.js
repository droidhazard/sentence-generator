const words = require("./words");

// helpers
const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

const isThirdPerson = (subject) => {
  return ["He", "She", "John", "The dog"].includes(subject);
};

// sentence generators

function presentSimple({ negative = false, question = false }) {
  const subject = random(words.subjects);
  const verb = random(words.verbs);
  const object = random(words.objects);
  const time = random(words.time);

  const third = isThirdPerson(subject);

  if (question) {
    const aux = third ? "does" : "do";
    return `${aux} ${subject} ${verb.base} ${object}?`;
  }

  if (negative) {
    const aux = third ? "does not" : "do not";
    return `${subject} ${aux} ${verb.base} ${object}.`;
  }

  const mainVerb = third ? verb.third : verb.base;
  return `${subject} ${mainVerb} ${object} ${time}.`;
}

function pastSimple({ negative = false, question = false }) {
  const subject = random(words.subjects);
  const verb = random(words.verbs);
  const object = random(words.objects);

  if (question) {
    return `Did ${subject} ${verb.base} ${object}?`;
  }

  if (negative) {
    return `${subject} did not ${verb.base} ${object}.`;
  }

  return `${subject} ${verb.past} ${object}.`;
}

function futureSimple({ negative = false, question = false }) {
  const subject = random(words.subjects);
  const verb = random(words.verbs);
  const object = random(words.objects);

  if (question) {
    return `Will ${subject} ${verb.base} ${object}?`;
  }

  if (negative) {
    return `${subject} will not ${verb.base} ${object}.`;
  }

  return `${subject} will ${verb.base} ${object}.`;
}

// controller

function generateSentence() {
  const tenseTypes = ["present", "past", "future"];
  const tense = random(tenseTypes);

  const negative = Math.random() > 0.5;
  const question = Math.random() > 0.7;

  let sentence;

  switch (tense) {
    case "present":
      sentence = presentSimple({ negative, question });
      break;
    case "past":
      sentence = pastSimple({ negative, question });
      break;
    case "future":
      sentence = futureSimple({ negative, question });
      break;
  }

  return {
    tense,
    negative,
    question,
    sentence,
  };
}

// run

for (let i = 0; i < 5; i++) {
  const result = generateSentence();
  console.log(result);
}
