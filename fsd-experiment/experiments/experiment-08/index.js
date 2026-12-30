require('dotenv').config(); const { MongoClient } = require('mongodb');
(async () => { const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
 try { await client.connect(); const col = client.db('studentDB').collection('students'); await col.deleteMany({});
  await col.insertMany([{name:'Aman',age:19},{name:'Riya',age:22},{name:'Karan',age:21},{name:'Neha',age:18},{name:'Parth',age:21}]);
  console.log('Students older than 20:', await col.find({age:{$gt:20}}).toArray());
  await col.updateOne({name:'Aman'},{$set:{age:20}}); console.log('Updated Aman:', await col.findOne({name:'Aman'}));
  await col.deleteOne({name:'Neha'}); console.log('Final records:', await col.find().toArray());
 } catch(e) { console.error(e.message); process.exitCode=1; } finally { await client.close(); }
})();
