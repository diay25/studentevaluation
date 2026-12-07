// ===== Edit this file to set up your class =====
window.PEER_CONFIG = {
  title: "Group Presentation – Peer Evaluation",

  // Number of groups presenting (groups are numbered 1..N).
  numGroups: 11,

  // After this moment ratings can no longer be submitted or changed (also set DEADLINE in Code.gs).
  // -05:00 = Eastern Standard Time. Set to "" for no deadline.
  deadline: "2026-12-08T11:50:00-05:00",

  // Optional: names / topics shown next to each group number. Leave "" to show only the number.
  groupLabels: {
    // 1: "Apple vs Samsung",
    // 2: "Netflix vs Disney",
  },

  // Paste the Google Apps Script web-app URL here (see README.md).
  // Leave empty to run in demo mode (answers are saved only in this browser).
  backendUrl: "https://script.google.com/macros/s/AKfycbzIqVt8bPx3v_Mwq9IDWHvRcz9esdJKlzdeVEtX2uiEWnpkbIwmVrDY913kSgemr1YS/exec",

  // Optional class code students must type to submit (also set CLASS_CODE in Code.gs). "" = none.
  classCode: "",

  // Show students the "Class median" tab on the overview page (it unlocks only after the deadline).
  showClassMedian: true,

  criteria: [
    { id: "question",   label: "Is their question clearly defined?",                    max: 5,  low: "Very confusing",               high: "Crystal clear" },
    { id: "interest",   label: "Is their case interesting?",                            max: 5,  low: "Very boring",                  high: "Very interesting" },
    { id: "understand", label: "Do you understand the strategic concept better now?",   max: 10, low: "Not at all",                   high: "I could explain it to others" },
    { id: "insight",    label: "Did the case show something new about the concept?",    max: 10, low: "Just the textbook version",    high: "A clear insight on when it works or fails" },
    { id: "follow",     label: "How easy is it to follow the business case?",           max: 5,  low: "Very difficult",               high: "Very easy" },
    { id: "convincing", label: "Is their answer convincing?",                           max: 5,  low: "Key information missing",      high: "Well supported, no obvious gaps" },
    { id: "lessons",    label: "Can their lessons apply to other businesses?",          max: 5,  low: "Only to these two firms",      high: "Widely applicable" },
    { id: "delivery",   label: "Is the delivery clear and on time?",                    max: 5,  low: "Hard to follow or over time",  high: "Clear, engaging, on time" }
  ]
};
