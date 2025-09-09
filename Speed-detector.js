function speedDetector(speed) {
  if (speed <= 70) {
    console.log("Ok");
  } else {
    const points = Math.floor((speed - 70) / 5);
    console.log("Points:", points);
  }
  /* Math.floor() to round down to the nearest whole number */
  /* Declared points variable and from the expression, each increment adds one demerit point.*/
  /* Stored that value in the points variable. */

  if (points > 12) {
    console.log("License suspended");

    /* Checks if license should be suspended past 12 points */
  }
}
