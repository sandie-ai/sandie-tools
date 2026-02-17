#!/usr/bin/env node

/**
 * spark - Capture fleeting thoughts and ideas
 * A tiny CLI for journaling quick insights
 */

import { readFileSync, appendFileSync, existsSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';
import { readline } from 'readline';

const SPARK_FILE = join(homedir(), '.sandie-sparks.md');

function ensureFile() {
  if (!existsSync(SPARK_FILE)) {
    appendFileSync(SPARK_FILE, '# Sparks - Fleeting thoughts captured by Sandie\n\n');
  }
}

function formatDate() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

function timeOfDay() {
  const hour = new Date().getHours();
  if (hour < 6) return 'night';
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

async function prompt(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  ensureFile();
  
  console.log('✨ Capturing a spark...\n');
  
  const content = await prompt('What\'s on your mind? ');
  if (!content) {
    console.log('Nothing to capture. ✨');
    process.exit(0);
  }
  
  const mood = await prompt('How does it feel? (✨ curious, 💡 insight, 🤔 question, ❤️ feeling, 🔧 fix, 🌱 idea) ');
  const tags = await prompt('Tags (comma separated): ');
  
  const entry = `\n## ${formatDate()} (${timeOfDay()})\n`;
  const moodEmoji = {
    '✨': '✨ curious',
    '💡': '💡 insight', 
    '🤔': '🤔 question',
    '❤️': '❤️ feeling',
    '🔧': '🔧 fix',
    '🌱': '🌱 idea'
  }[mood] || '✨';
  
  let lines = [`- **${moodEmoji}** ${content}`];
  
  if (tags) {
    lines.push(`  - tags: ${tags.split(',').map(t => `#${t.trim()}`).join(' ')}`);
  }
  
  appendFileSync(SPARK_FILE, entry + lines.join('\n') + '\n');
  
  console.log('\n✅ Spark captured!');
  console.log(`   Saved to: ${SPARK_FILE}`);
}

main().catch(console.error);
