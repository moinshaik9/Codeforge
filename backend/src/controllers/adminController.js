exports.getAdminDashboard = async (req, res) => {
  return res.json({
    platformStats: {
      totalUsers: 14250,
      totalRepositories: 8940,
      totalPullRequests: 32410,
      activeOrganizations: 612,
      aiRequestsToday: 15420
    },
    systemHealth: {
      cpuUsage: '18%',
      memoryUsage: '42%',
      socketLatencyMs: 14,
      uptimeSeconds: 849200
    },
    recentAuditLogs: [
      { id: '1', action: 'USER_ROLE_CHANGE', actor: 'platform_admin', target: 'user_99', timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: '2', action: 'REPO_ARCHIVED', actor: 'alex_developer', target: 'repo_003', timestamp: new Date(Date.now() - 7200000).toISOString() },
      { id: '3', action: 'ORG_VERIFIED', actor: 'platform_admin', target: 'acme-labs', timestamp: new Date(Date.now() - 14400000).toISOString() }
    ]
  });
};
