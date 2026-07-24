const crypto = require('crypto');

/**
 * CodeForge Git Engine Simulation Service
 * Provides Git tree operations: hash calculation, branch creation, commit creation, diff computation, merge logic & conflict detection.
 */
class GitSimulationService {
  generateSha() {
    return crypto.randomBytes(20).toString('hex');
  }

  createCommit({ message, author, filesChanged = [], parentSha = null }) {
    const sha = this.generateSha();
    const additions = filesChanged.reduce((acc, f) => acc + (f.additions || 5), 0) || 12;
    const deletions = filesChanged.reduce((acc, f) => acc + (f.deletions || 1), 0) || 3;

    return {
      sha,
      message,
      author,
      parentSha,
      additions,
      deletions,
      filesChanged,
      timestamp: new Date().toISOString()
    };
  }

  detectMergeConflicts(sourceBranch, targetBranch, filesSource = [], filesTarget = []) {
    const conflicts = [];
    const sourceMap = new Map(filesSource.map(f => [f.name, f.content]));

    filesTarget.forEach(targetFile => {
      if (sourceMap.has(targetFile.name)) {
        const sourceContent = sourceMap.get(targetFile.name);
        if (sourceContent !== targetFile.content) {
          conflicts.push({
            filename: targetFile.name,
            reason: 'Concurrent modifications on identical line ranges',
            conflictDiff: `<<<<<<< ${sourceBranch}\n${sourceContent}\n=======\n${targetFile.content}\n>>>>>>> ${targetBranch}`
          });
        }
      }
    });

    return {
      hasConflict: conflicts.length > 0,
      conflicts
    };
  }

  calculateLanguageDistribution(files = []) {
    const extMap = {
      js: 'JavaScript',
      jsx: 'JavaScript',
      ts: 'TypeScript',
      tsx: 'TypeScript',
      py: 'Python',
      go: 'Go',
      rs: 'Rust',
      css: 'CSS',
      html: 'HTML',
      json: 'JSON',
      md: 'Markdown'
    };

    const counts = {};
    let total = 0;

    files.forEach(file => {
      const ext = (file.name || '').split('.').pop().toLowerCase();
      const lang = extMap[ext] || 'Other';
      counts[lang] = (counts[lang] || 0) + 1;
      total += 1;
    });

    if (total === 0) return [{ name: 'JavaScript', percentage: 100 }];

    return Object.keys(counts).map(lang => ({
      name: lang,
      percentage: Math.round((counts[lang] / total) * 100)
    }));
  }
}

module.exports = new GitSimulationService();
