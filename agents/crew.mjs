import fs from "node:fs";
import { execSync } from "node:child_process";
fs.mkdirSync("runs", { recursive: true });
fs.mkdirSync("reports", { recursive: true });

if (process.argv[2] === "report") {
  const task = fs.readFileSync("runs/task.txt", "utf8");
  const diff = execSync("git status --short", { encoding: "utf8" });
  fs.writeFileSync("reports/morning.md", `# Report\n\nTask: ${task}\n\nFiles changed:\n\n${diff}\nNot verified. Needs human review.\n`);
  console.log("Reporter: wrote reports/morning.md");
} else {
  const url = "https://sonarcloud.io/api/issues/search?resolved=false&ps=1&componentKeys=" + process.argv[2];
  const res = await fetch(url, { headers: { Authorization: "Bearer " + process.env.SONAR_TOKEN } });
  if (!res.ok) throw new Error("SonarQube returned " + res.status);
  const issue = (await res.json()).issues[0];
  if (!issue) throw new Error("No open issues found. Check the project key.");
  const file = issue.component.split(":").pop();
  const task = `Fix only this SonarQube issue in ${file} line ${issue.line}: ${issue.message}. Do not edit tests, commit or push.`.replaceAll('"', "'");
  fs.writeFileSync("runs/task.txt", task);
  console.log("Campaigner: " + task);
}
