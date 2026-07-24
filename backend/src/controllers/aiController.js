const aiService = require('../services/aiService');

exports.generateReadme = async (req, res) => {
  const { repoName, description, stack } = req.body;
  const readme = await aiService.generateReadme({ repoName, description, stack });
  return res.json({ readme });
};

exports.generateCommitMessage = async (req, res) => {
  const { diffText, promptHint } = req.body;
  const commitMessage = await aiService.generateCommitMessage({ diffText, promptHint });
  return res.json({ commitMessage });
};

exports.generatePRDescription = async (req, res) => {
  const { title, sourceBranch, targetBranch, changesSummary } = req.body;
  const prDescription = await aiService.generatePRDescription({ title, sourceBranch, targetBranch, changesSummary });
  return res.json({ prDescription });
};

exports.reviewCode = async (req, res) => {
  const { codeSnippet, filename } = req.body;
  const review = await aiService.reviewCode({ codeSnippet, filename });
  return res.json(review);
};

exports.generateReleaseNotes = async (req, res) => {
  const { version, prs, commits } = req.body;
  const releaseNotes = await aiService.generateReleaseNotes({ version, prs, commits });
  return res.json({ releaseNotes });
};

exports.explainCode = async (req, res) => {
  const { codeSnippet } = req.body;
  const explanation = await aiService.explainCode({ codeSnippet });
  return res.json(explanation);
};
