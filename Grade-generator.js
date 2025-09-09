let marks = parseInt(prompt("Enter student marks (0-100): "));
{
  /* Introduced prompt() to allow the user to enter their marks interactively */
  /* Introduced parseInt to convert the string into a number since prompt() returns a string by default.  */
  if (marks >= 0 && marks <= 100) {
    if (marks >= 79) {
      return "A";
    } else if (marks >= 60) {
      return "B";
    } else if (marks >= 49) {
      return "C";
    } else if (marks >= 40) {
      return "D";
    } else {
      return "E";
    }
  } else {
    return "Invalid input";
  }
}
/* The last else block catches any input that doesn't fall between 0 and 100 e.g negative numbers & values over 100. */
