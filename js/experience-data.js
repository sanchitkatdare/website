// Entries for the "Search my experience" section (js/experience.js reads this).
// Each entry: a short blurb and the tags a visitor might type to find it.
// Tags are lowercase. Multi-word tags are fine ("machine learning").
// aliases: other spellings that should find a tag, as "typed": "tag".
window.EXPERIENCE = {
  entries: [
    {
      blurb: "SAMPLE - replace with your own blurb. One to three sentences about work with these tools.",
      tags: ["python", "postgres", "data pipelines"],
    },
    {
      blurb: "SAMPLE - replace with your own blurb. Tags decide which searches show this entry.",
      tags: ["javascript", "react", "salesforce"],
    },
  ],
  aliases: {
    "js": "javascript",
    "postgresql": "postgres",
    "sfdc": "salesforce",
  },
};
