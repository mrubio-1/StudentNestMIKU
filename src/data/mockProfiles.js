const lifestyleDefaults = {
  sleepSchedule: "Night Owl",
  noiseLevel: "Moderate",
  pets: "No Pets",
  smoking: "Non-Smoker",
  guests: "Occasionally",
  cleanliness: "Clean",
};

const mockProfiles = [
  {
    id: "me",
    displayName: "Ahmed H.",
    email: "ahmed@lsu.edu",
    major: "Computer Science",
    year: "Junior",
    bio:
      "Looking for a chill roommate near campus. I keep things clean and mostly study in the evenings. Down for occasional hangouts but respect quiet hours.",
    budget: "$600 - $800/mo",
    moveIn: "August 2026",
    location: "Baton Rouge, LA",
    lifestyle: lifestyleDefaults,
  },
  {
    id: "jordan-davis",
    displayName: "Jordan Davis",
    email: "jordan@lsu.edu",
    major: "Marketing",
    year: "Senior",
    bio:
      "I like a quiet apartment during the week and a social one on weekends. Big LSU sports fan and usually up early for classes.",
    budget: "$700 - $900/mo",
    moveIn: "August 2026",
    location: "Near LSU Campus",
    lifestyle: {
      sleepSchedule: "Early Bird",
      noiseLevel: "Moderate",
      pets: "Pet Friendly",
      smoking: "Non-Smoker",
      guests: "Occasionally",
      cleanliness: "Very Clean",
    },
  },
];

export default mockProfiles;
