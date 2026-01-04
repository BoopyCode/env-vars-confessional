#!/usr/bin/env node

// Env Vars Confessional - Where your environment variables come to confess their sins
// Usage: node env-confessional.js [.env.example]

const fs = require('fs');
const path = require('path');

// The sacred text that reveals what SHOULD be
const exampleFile = process.argv[2] || '.env.example';

// What actually exists in this sinful world
const currentEnv = process.env;

console.log('\n📿 ENVIRONMENT VARIABLES CONFESSIONAL 📿');
console.log('=' .repeat(50));

// Read the holy template if it exists
let requiredVars = {};
if (fs.existsSync(exampleFile)) {
    const content = fs.readFileSync(exampleFile, 'utf8');
    content.split('\n').forEach(line => {
        line = line.trim();
        if (line && !line.startsWith('#')) {
            const match = line.match(/^([A-Z_][A-Z0-9_]*)=/);
            if (match) {
                requiredVars[match[1]] = line;
            }
        }
    });
    console.log(`📖 Reading commandments from: ${exampleFile}`);
} else {
    console.log(`⚠️  No ${exampleFile} found. Flying blind like a dev on Monday morning.`);
}

console.log('\n🧐 CURRENT CONFESSIONS:');
console.log('-' .repeat(50));

const allKeys = new Set([...Object.keys(requiredVars), ...Object.keys(currentEnv)]);
let sins = 0;
let virtues = 0;

allKeys.forEach(key => {
    const hasValue = currentEnv[key] !== undefined;
    const isRequired = requiredVars[key] !== undefined;
    
    if (isRequired && !hasValue) {
        console.log(`❌ ${key}: MISSING - "${requiredVars[key]}"`);
        sins++;
    } else if (isRequired && hasValue) {
        console.log(`✅ ${key}: SET (${currentEnv[key].length} chars)`);
        virtues++;
    } else if (!isRequired && hasValue) {
        console.log(`➖ ${key}: EXTRA (${currentEnv[key].length} chars)`);
    }
});

console.log('\n📊 FINAL JUDGMENT:');
console.log('-' .repeat(50));
console.log(`✅ Virtues: ${virtues}`);
console.log(`❌ Sins: ${sins}`);
console.log(`➖ Extras: ${Object.keys(currentEnv).length - virtues}`);

if (sins > 0) {
    console.log('\n🔥 HELLFIRE AWAITS! Missing required variables.');
    process.exit(1);
} else if (Object.keys(requiredVars).length > 0) {
    console.log('\n😇 ALL SINS FORGIVEN! Environment is blessed.');
} else {
    console.log('\n🤷‍♂️ No commandments to follow. Living in anarchy.');
}
