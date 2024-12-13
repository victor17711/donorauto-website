module.exports = {
  apps: [
    {
      name: 'donor', 
      script: 'node_modules/next/dist/bin/next', 
      args: 'start', 
      instances: 'max', 
      exec_mode: 'cluster', 
      env: {
        NODE_ENV: 'production', 
      },
    },
  ],
};
