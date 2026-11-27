import db from './connection.js';

// process.argv.find((argument) => argument === '--create-database');

const createMode = process.argv.includes('--create-database');

if (createMode) {
    db.exec("DROP TABLE IF EXISTS campaigns;");
    db.exec("DROP TABLE IF EXISTS players;");
}

/* 
SQL Conventions
    table name must be plural
    table names and columns must use snake case
    table names and columns must use lowercase
*/

// DDL
db.exec(
`CREATE TABLE IF NOT EXISTS players (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(255) NOT NULL,
    role TEXT CHECK ( role IN ('dungeon_master', 'player') ) NOT NULL
);

CREATE TABLE IF NOT EXISTS campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dungeon_master_id INTEGER,
    name TEXT,
    start_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    end_date DATETIME,
    custom_made BOOLEAN,
    FOREIGN KEY (dungeon_master_id) REFERENCES players (id)
);
`);

// DML
// Seeding
if (createMode) {
    db.exec("INSERT INTO players (name, role) VALUES ('Joshua', 'dungeon_master');");
    db.exec("INSERT INTO players (name, role) VALUES ('Sofus', 'player');");
    db.exec("INSERT INTO players (name, role) VALUES ('Janus', 'player');");
    db.exec("INSERT INTO players (name, role) VALUES ('Silke', 'player');");
    db.exec("INSERT INTO campaigns (dungeon_master_id, name, custom_made) VALUES (1, 'The Vampire Queen', 1);");
}

