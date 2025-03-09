# ResumeCraft

A tiny CLI to generate tailored resumes from a profile + job description.

- Input: `profile.json` and `job.txt`
- Output: `resume.md` scored and sorted bullets

Usage:

```
resumecraft profile.json job.txt [out.md]
```

Notes:
- This is a simple heuristic scorer; it just checks word overlap.
- Keep bullets action- and outcome-oriented; the tool will rank them.
- You can run `npm test` for a tiny sanity check.

Example profile.json:

```
{
  "name": "Alex Doe",
  "title": "Software Engineer",
  "location": "Remote",
  "email": "alex@example.com",
  "website": "alex.dev",
  "skills": ["JS", "Node", "React", "SQL"],
  "experience": [
    {
      "role": "Engineer",
      "company": "Acme",
      "years": "2022-2024",
      "highlights": [
        "Built APIs",
        "Improved tests",
        "Shipped features"
      ]
    }
  ]
}
```
