
'use strict';

const fs = require('fs');
const path = require('path');

const MIGRATIONS = path.join(__dirname, '..', 'db', 'migrations');
const OUT = path.join(__dirname, '..', 'docs', 'data-dictionary.md');

const descriptions = {
  users: 'Stores registered accounts, identity, role, and authentication details.',
  question_sets: 'Stores question collections created by hosts.',
  questions: 'Stores questions belonging to a question set.',
  choices: 'Stores answer choices for questions.',
  power_cards: 'Stores special power cards and their effects.',
  game_sessions: 'Stores game sessions, join codes, and session status.',
  seat: 'Stores player seating information in a game.',
  players: 'Stores players who joined a game session.',
  participants: 'Stores solo players or teams participating in a session.',
  participant_members: 'Links players to team participants.',
  decks: 'Stores card decks assigned to participants.',
  question_cards: 'Links questions to their card point values.',
  cards: 'Stores playable cards in participant decks.',
  participant_power_cards: 'Tracks power cards acquired by participants.',
  answers: 'Stores player answers and scoring changes.',
  aid_requests: 'Stores requests for assistance between participants.',
  revivals: 'Stores revival outcomes and point transfers.',
  comeback_challenges: 'Stores comeback challenges after revival.',
  comeback_cards: 'Stores questions used in comeback challenges.',
  game_results: 'Stores final participant scores and game statistics.',
};

const files = fs.readdirSync(MIGRATIONS)
  .filter((name) => name.endsWith('.js'))
  .sort();

const tables = new Map();

for (const file of files) {
  const source = fs.readFileSync(path.join(MIGRATIONS, file), 'utf8');

  const createTable = source.match(/createTable\(['"](\w+)['"],\s*\{([\s\S]*?)\n\s*\}\)/);
  if (createTable) {
    const [, table, body] = createTable;
    const columns = [];

    for (const match of body.matchAll(/^\s{6}(\w+):\s*\{([^}]+)\}/gm)) {
      const [, column, definition] = match;
      const type = definition.match(/type:\s*Sequelize\.(\w+)(?:\((\d+)\))?/);
      const nullable = /allowNull:\s*true/.test(definition);
      const primary = /primaryKey:\s*true/.test(definition);
      const auto = /autoIncrement:\s*true/.test(definition);
      const references = definition.match(/references:\s*\{\s*model:\s*['"](\w+)['"],\s*key:\s*['"](\w+)['"]/);
      const defaultValue = definition.match(/defaultValue:\s*([^,}]+)/);

      let dataType = type ? type[1] : 'Unknown';
      if (type && type[2]) dataType += `(${type[2]})`;
      if (dataType === 'STRING') dataType = 'VARCHAR';
      if (dataType.startsWith('STRING(')) dataType = dataType.replace('STRING', 'VARCHAR');
      if (dataType === 'DATE') dataType = 'TIMESTAMP';

      const rules = [];
      if (primary) rules.push('PK');
      if (auto) rules.push('Auto increment');
      if (references) rules.push(`FK → ${references[1]}.${references[2]}`);

      columns.push({
        column,
        dataType,
        nullable: nullable ? 'Yes' : 'No',
        defaultValue: defaultValue ? defaultValue[1].trim() : '',
        rules: rules.join('; '),
      });
    }

    tables.set(table, columns);
  }

  const addColumn = source.match(/addColumn\(['"](\w+)['"],\s*['"](\w+)['"],\s*\{([\s\S]*?)\}\)/);
  if (addColumn && tables.has(addColumn[1])) {
    const [, table, column, definition] = addColumn;
    const type = definition.match(/type:\s*Sequelize\.(\w+)(?:\((\d+)\))?/);
    let dataType = type ? type[1] : 'Unknown';
    if (type && type[2]) dataType += `(${type[2]})`;
    if (dataType === 'STRING') dataType = 'VARCHAR';
    if (dataType.startsWith('STRING(')) dataType = dataType.replace('STRING', 'VARCHAR');
    if (dataType === 'DATE') dataType = 'TIMESTAMP';

    tables.get(table).push({
      column,
      dataType,
      nullable: /allowNull:\s*true/.test(definition) ? 'Yes' : 'No',
      defaultValue: '',
      rules: '',
    });
  }
}

const lines = [
  '# Data Dictionary',
  '',
  'Generated from project database migrations. Verify against the live database when available.',
  '',
];

for (const [table, columns] of tables) {
  lines.push(`### \`${table}\``, '');
  lines.push('| Column | Type | Null | Default | Keys and rules | Description |');
  lines.push('|---|---|---|---|---|---|');

  for (const col of columns) {
    const description = `${descriptions[table] || 'Stores project data.'} Field: ${col.column}.`;
    lines.push(`| \`${col.column}\` | ${col.dataType} | ${col.nullable} | ${col.defaultValue} | ${col.rules} | ${description} |`);
  }

  lines.push('');
}

fs.writeFileSync(OUT, `${lines.join('\n')}\n`);
console.log(`Wrote docs/data-dictionary.md: ${tables.size} tables.`);
