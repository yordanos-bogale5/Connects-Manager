#!/usr/bin/env node
import { Command } from 'commander';
import axios from 'axios';
import dotenv from 'dotenv';
import { allocateConnects } from './browser.js';

// Load environment variables
dotenv.config();

const verifyConfig = () => {
  // For API mode
  if (process.env.MODE === 'api') {
    if (!process.env.UPWORK_CLIENT_ID || !process.env.UPWORK_CLIENT_SECRET) {
      console.error('Error: Missing Upwork API credentials for API mode');
      console.info('Please configure your .env file with:');
      console.info('UPWORK_CLIENT_ID=your_client_id');
      console.info('UPWORK_CLIENT_SECRET=your_client_secret');
      process.exit(1);
    }
  }
  // For browser mode
  else if (!process.env.UPWORK_EMAIL || !process.env.UPWORK_PASSWORD) {
    console.error('Error: Missing Upwork login credentials for browser mode');
    console.info('Please configure your .env file with:');
    console.info('UPWORK_EMAIL=your@email.com');
    console.info('UPWORK_PASSWORD=your_password');
    process.exit(1);
  }
};

const program = new Command();

program
  .name('upwork-connects')
  .description('CLI tool to manage existing Upwork connects')
  .version('1.0.0')
  .option('-m, --mode <type>', 'Operation mode: api or browser', 'browser')
  .option('-v, --verbose', 'Show detailed progress', false);

// Add connects command
program
  .command('add')
  .description('Allocate existing connects to your account')
  .argument('<amount>', 'Number of connects to allocate')
  .action(async (amount) => {
    try {
      verifyConfig();
      
      if (program.opts().mode === 'api') {
        console.log(`Attempting to allocate ${amount} connects via API...`);
        console.log('API mode not fully implemented - check Upwork API docs');
      } else {
        console.log(`Starting browser automation to allocate ${amount} connects...`);
        if (program.opts().verbose) {
          console.log('Running in verbose mode - browser will be visible');
        }
        
        await allocateConnects(amount);
        console.log('Connect allocation process completed');
      }
    } catch (error) {
      console.error('Operation failed:', error.message);
      if (program.opts().verbose) {
        console.error('Detailed error:', error);
      }
      process.exit(1);
    }
  });

program.parse();
