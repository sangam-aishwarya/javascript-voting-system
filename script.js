const poll = new Map();

// Add option function
const addOption = (option) => {
  if (!option) {
    return "Option cannot be empty.";
  }

  if (poll.has(option)) {
    return `Option "${option}" already exists.`;
  }

  poll.set(option, new Set());
  return `Option "${option}" added to the poll.`;
};
const vote = (option, voterId) => {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }

  const voters = poll.get(option);

  if (voters.has(voterId)) {
    return `Voter ${voterId} has already voted for "${option}".`;
  }

  voters.add(voterId);
  return `Voter ${voterId} voted for "${option}".`;
};

function displayResults() {
  let res = "Poll Results:\n";

  poll.forEach((voters, option) => {
    res += `${option}: ${voters.size} votes\n`;
  });

  return res.trim();
}
console.log(addOption("Egypt"));
console.log(addOption("Turkey"));
console.log(addOption("Malaysia"));
console.log(addOption("Algeria"));



console.log(vote("Malaysia", "traveler1"));
console.log(vote("Turkey", "traveler1"));
console.log(vote("Algeria", "traveler1"));
console.log(vote("Algeria", "traveler1"));

console.log(displayResults ());

