# SQL    vs.     MongoDB
database         database
table            collection
row              json
column           key
cell             value


# JSON Schema
==================

https://www.mongodb.com/resources/languages/json-schema-examples


# Why MongoDB
==================

1. If the data is variable.
2. Rapid prototyping
3. If there are no relations between the data
4. Frankenstein: Relational databases for the business logic and MongoDB for logging


# MySQL          vs.            MongoDB
==================

show databases                  show dbs
use <database_name>             use <database_name>
create table <table_name>       db.createCollection("<collection_name>") 
DROP TABLE <table_name>         db.<collection>.drop()


INSERT                          db.<collection>.insertOne, insertMany   
SELECT                          db.<collection>.find({ <search_criteria> })
UPDATE                          db.<collection>.updateOne(<search_criteria>, <update_with>), updateMany, replaceOne, replaceMany
DELETE                          db.<collection>.deleteOne(<search_criteria>), deleteMany