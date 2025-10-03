require('dotenv').config();
const mongoose = require('mongoose');
const { Worker, Stock, Sale } = require('./models');

mongoose.connect(process.env.MONGO_URI,{useNewUrlParser:true, useUnifiedTopology:true})
.then(async ()=>{
  console.log('MongoDB connected, seeding data...');
  await Worker.deleteMany();
  await Stock.deleteMany();
  await Sale.deleteMany();

  const manager = await Worker.create({
    fullName:'Grace Akello', NIN:'B987654321', contact:'0711123456',
    bioData:'Manager', role:'Manager', registrationID:'MWF002',
    email:'grace@mwf.test', password:'Manager123!'
  });

  const sales = await Worker.create({
    fullName:'John Mwangi', NIN:'A123456789', contact:'0700123456',
    bioData:'Sales', role:'Sales', registrationID:'MWF001',
    email:'john@mwf.test', password:'Sales123!'
  });

  await Stock.create([
    {productName:'Mahogany Timber', type:'Hardwood', costPrice:1200, quantity:50, productPrice:1500, supplierName:'UpCountry Woods Ltd', quality:'A', color:'Brown', measurements:'5x10'},
    {productName:'Dining Table Set', type:'Furniture', costPrice:50000, quantity:10, productPrice:65000, supplierName:'Local Workshop', quality:'A', color:'Oak', measurements:'6-seater'}
  ]);

  await Sale.create({
    customerName:'BuildCo Ltd', productType:'Hardwood', productName:'Mahogany Timber', quantity:10,
    paymentType:'Bank Overdraft', salesAgentName:'John Mwangi', transportProvided:true,
    unitPrice:1500, totalPrice:1500*10*1.05
  });

  console.log('Seeding complete');
  process.exit();
})
.catch(err=> console.log(err));
