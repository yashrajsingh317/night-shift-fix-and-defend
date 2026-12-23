import fs from 'node:fs';
import path from 'node:path';

const runsDir = path.resolve('runs');
fs.mkdirSync(runsDir, { recursive: true });
const stateFile = path.join(runsDir, 'state.json');

function saveState(step, data) {
  const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};
  state[step] = { timestamp: new Date().toISOString(), ...data };
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2));
  console.log(`State saved for step: ${step}`);
}

async function campaigner() {
  console.log('Campaigner agent running...');
  const issues = [
    { key: 'SONAR-001', message: 'Null pointer dereference in Http.ts', severity: 'HIGH' }
  ];
  saveState('campaigner', { issuesCount: issues.length, issues });
  return issues[0];
}

async function fixer(issue) {
  console.log(`Fixer agent running for issue: ${issue.key}`);
  const branchName = `fix-${issue.key.toLowerCase()}`;
  saveState('fixer', { issue: issue.key, branchName, status: 'fixed' });
  return branchName;
}

async function skeptic(issue, branch) {
  console.log(`Skeptic agent reviewing branch: ${branch}`);
  const edgeCases = [
    'Check behavior on empty responses',
    'Verify timeout handling under network partitions'
  ];
  saveState('skeptic', { issue: issue.key, edgeCases });
  return edgeCases;
}

async function reporter(issue, branch, edgeCases) {
  console.log('Reporter agent running...');
  const reportsDir = path.resolve('reports');
  fs.mkdirSync(reportsDir, { recursive: true });
  const reportPath = path.join(reportsDir, 'morning.md');
  const content = `# Morning Report\n\n- Issue Handled: ${issue.key} - ${issue.message}\n- Branch Created: ${branch}\n- Skeptic Edge Cases: ${edgeCases.join(', ')}\n- Date: ${new Date().toISOString()}\n`;
  fs.writeFileSync(reportPath, content);
  saveState('reporter', { reportPath });
}

async function main() {
  console.log('Starting Omega 5-agent prototype workflow...');
  saveState('start', { status: 'running' });
  const issue = await campaigner();
  const branch = await fixer(issue);
  const edgeCases = await skeptic(issue, branch);
  await reporter(issue, branch, edgeCases);
  saveState('complete', { status: 'success' });
  console.log('Workflow complete.');
}

main().catch(err => {
  console.error('Workflow error:', err);
  saveState('error', { error: err.message });
  process.exit(1);
});
