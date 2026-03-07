/* ---------------------------
💎 Sign Finder Challenge
------------------------------
Create a Node.js app that determines the astrological and zodiac signs for the user based on their birthday.

Read the instructions in the README.md file in this folder.
---------------------------- */
// Import required packages
// Import CommonJS module correctly in ES module
// sign-finder.js

import horoscope from "horoscope";

// Parse command-line arguments using JSON.parse
let month, day, year;

try {
  month = JSON.parse(process.argv[2]);
  day = JSON.parse(process.argv[3]);
  year = JSON.parse(process.argv[4]);
} catch (error) {
  console.log("Invalid input! Please enter numbers for month, day, and year (e.g., 6 12 1990).");
  console.log("Error:", error.message); // Shows the JSON.parse error
  process.exit(1); // Stop execution if parsing fails
}

// Input validation using if…else if
if (!month || month < 1 || month > 12) {
  console.log("Please enter a valid birth month (1-12).");
  process.exit(1);
} else if (!day || day < 1 || day > 31) {
  console.log("Please enter a valid birth day (1-31).");
  process.exit(1);
} else if (!year) {
  console.log("Please enter a valid birth year (e.g., 1990).");
  process.exit(1);
}

// Shorter astrological sign function
function getAstroSign(month, day) {
  // Array of zodiac signs with the last day of the sign for each month
  const signs = [
    { sign: "Capricorn", end: 19 },
    { sign: "Aquarius", end: 18 },
    { sign: "Pisces", end: 20 },
    { sign: "Aries", end: 19 },
    { sign: "Taurus", end: 20 },
    { sign: "Gemini", end: 20 },
    { sign: "Cancer", end: 22 },
    { sign: "Leo", end: 22 },
    { sign: "Virgo", end: 22 },
    { sign: "Libra", end: 22 },
    { sign: "Scorpio", end: 21 },
    { sign: "Sagittarius", end: 21 },
  ];

  // Adjust month index (0-based array)
  const m = month - 1;
  return day <= signs[m].end ? signs[m].sign : signs[(m + 1) % 12].sign;
}

// Get astrological and zodiac signs
const astroSign = getAstroSign(month, day);
const zodiacSign = horoscope.getZodiac(year);

// Output result
console.log(`Your astrological sign is ${astroSign} and your zodiac sign is ${zodiacSign}.`);