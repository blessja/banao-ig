module.exports = {
  apps: [
    {
	    name: "ig-fe-pre-prod",
      script: "npm",
      args: "start",
      instances: 1,
      exec_mode: "fork",
      env: { NODE_ENV: "production", PORT: 3004 },
    },
  ],
};
