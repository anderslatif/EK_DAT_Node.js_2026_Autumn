# SQL    vs.     MongoDB
database         database
table            collection
row              json
column           key
cell             value


# JSON Schema
==================

MongoDB supports having a JSON schema:

https://www.mongodb.com/resources/languages/json-schema-examples

But not out of the box. The normal case is having a variable schema.


# Why use MongoDB
==================

1. Easy conversion from JavaScript objects to documents in MongoDB. 
2. If the data is variable.
3. Great for rapid prototyping
4. If there are no relations between the data
5. Frankenstein: Relational databases for the business logic and MongoDB for logging


# How to create relations in MongoDB
==================

1. Create your own id in one document and add it to the other document in the other collection.
2. Denormalization


{
    name: <soup_name>,
    brand: <brand_name>
    brandAddress: <brand_address>,
    stores: [<store_one>, <store_two>]
}



# MySQL          vs.            MongoDB
==================

SHOW DATABASES                  show dbs
USE <database_name>             use <database_name>
CREATE TABLE <table_name>       db.createCollection("<collection_name>") 
DROP TABLE <table_name>         db.<collection>.drop()
SHOW TABLES                     show collections


INSERT                          db.<collection>.insertOne, insertMany   
SELECT                          db.<collection>.find({ <search_criteria> })
UPDATE                          db.<collection>.updateOne(<search_criteria>, <update_with>), updateMany, replaceOne, replaceMany
DELETE                          db.<collection>.deleteOne(<search_criteria>), deleteMany