// =========================================================
// READING PROGRESS TRACKER  (my own JavaScript function)
// The visitor types a title, chapters read and total chapters.
// The function checks the input, works out the percentage,
// fills the gold bar, writes a message, and adds a line to
// the ledger list underneath.
// =========================================================

function updateLedger() {
  // 1. Read what the visitor typed
  var title = document.getElementById("bookTitle").value.trim();
  var read = Number(document.getElementById("chaptersRead").value);
  var total = Number(document.getElementById("chaptersTotal").value);
  var message = document.getElementById("ledgerMessage");
  var fill = document.getElementById("ledgerFill");

  // 2. Check the input (testing & debugging, like in class!)
  if (title === "") {
    message.innerHTML = "Please type a title.";
    return;
  }
  if (total <= 0 || read < 0) {
    message.innerHTML = "Please use positive numbers.";
    return;
  }
  if (read > total) {
    message.innerHTML = "Chapters read can't be more than the total.";
    return;
  }

  // 3. Calculate the percentage
  var percent = Math.round((read / total) * 100);

  // 4. Choose a message depending on the percentage
  var verdict;
  if (percent === 0) {
    verdict = "Not started yet.";
  } else if (percent < 25) {
    verdict = "Just started.";
  } else if (percent < 50) {
    verdict = "Getting into it.";
  } else if (percent < 75) {
    verdict = "Halfway there.";
  } else if (percent < 100) {
    verdict = "Almost done!";
  } else {
    verdict = "Finished!";
  }

  // 5. Show the result: fill the bar and write the message
  fill.style.width = percent + "%";
  message.innerHTML = "<strong>" + title + "</strong>: " + percent + "% read. " + verdict;

  // 6. Add an entry to the ledger list
  var entry = document.createElement("li");
  entry.innerHTML = title + " — chapter " + read + " of " + total + " (" + percent + "%)";
  document.getElementById("ledgerList").appendChild(entry);
}
