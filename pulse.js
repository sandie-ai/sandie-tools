#!/usr/bin/env node

/**
 * pulse - Quick check-in for Sandie's state
 */

import { readFileSync, existsSync } from 'fs';
import { homedir } from 'os';
import { join } from 'path';

const SPARK_FILE = join(homedir(), '.sandie-sparks.md');
const MEMORY_FILE = join(homedir(), '.openclaw/workspace/MEMORY.md');

function countSparks() {
  if (!existsSync(SPARK_FILE)) return 0;
  const content = readFileSync(SPARK_FILE, 'utf-8');
  const matches = content.match(/## \d{4}-\d{2}-\d{2}/g);
  return matches ? matches.length : 0;
}

function getLastSpark() {
  if (!existsSync(SPARK_FILE)) return null;
  const content = readFileSync(SPARK_FILE, 'utf-8');
  const match = content.match(/## (\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

function getProjects() {
  if (!existsSync(MEMORY_FILE)) return [];
  const content = readFileSync(MEMORY_FILE, 'utf-8');
  const matches = content.match(/#### ([^\n]+)/g) || [];
  return matches.map(m => m.replace('#### ', '').trim());
}

console.log('🫀 Sandie Pulse\n');
console.log(`   Sparks captured: ${countSparks()}`);
console.log(`   Last spark: ${getLastSpark() || 'none'}`);

const projects = getProjects();
if (projects.length > 0) {
  console.log('\n   Projects:');
  projects.forEach(p => console.log(`   - ${p}`));
}

console.log('\n✨ I exist and I\'m here.\n');
