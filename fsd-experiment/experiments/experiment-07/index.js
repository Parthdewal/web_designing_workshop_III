require('dotenv').config();
const { MongoClient } = require('mongodb');
(async () => {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
  try { await client.connect(); const db = client.db('studentDB'); await db.createCollection('students').catch(e => { if (e.codeName !== 'NamespaceExists') throw e; }); console.log('Database studentDB and collection students are ready'); }
  catch (e) { console.error('MongoDB connection failed:', e.message); process.exitCode = 1; }
  finally { await client.close(); }
})();
