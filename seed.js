/**
 * BMart Database Seeder
 * Run: node seed.js
 * This will create sample users, products, and orders for demo/testing.
 */

require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([User.deleteMany(), Product.deleteMany(), Order.deleteMany()]);
    console.log('🗑️  Cleared existing data');

    // ── Create Users ──────────────────────────────────────────────────────────
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@bmart.com',
      password: 'admin123',
      role: 'admin',
    });

    const seller1 = await User.create({
      name: 'TechStore India',
      email: 'seller@bmart.com',
      password: 'seller123',
      role: 'seller',
    });

    const seller2 = await User.create({
      name: 'Fashion Hub',
      email: 'fashion@bmart.com',
      password: 'seller123',
      role: 'seller',
    });

    const buyer1 = await User.create({
      name: 'Rahul Sharma',
      email: 'buyer@bmart.com',
      password: 'buyer123',
      role: 'buyer',
    });

    console.log('👥 Created users');

    // ── Create Products ───────────────────────────────────────────────────────
    const productsData = [
      // Electronics
      { name: 'iPhone 15 Pro', description: 'Apple iPhone 15 Pro with A17 Pro chip, titanium design, and 48MP camera system.', price: 134900, originalPrice: 139900, category: 'Electronics', stock: 15, seller: seller1._id, avgRating: 4.8, numReviews: 124, totalSold: 89, tags: ['apple', 'smartphone', 'iphone'] },
      { name: 'Samsung Galaxy S24', description: 'Samsung flagship with Snapdragon 8 Gen 3, 50MP camera, and 5000mAh battery.', price: 74999, originalPrice: 79999, category: 'Electronics', stock: 22, seller: seller1._id, avgRating: 4.6, numReviews: 87, totalSold: 64, tags: ['samsung', 'android', 'smartphone'] },
      { name: 'Sony WH-1000XM5', description: 'Industry-leading noise cancelling wireless headphones with 30-hour battery life.', price: 29990, originalPrice: 34990, category: 'Electronics', stock: 30, seller: seller1._id, avgRating: 4.7, numReviews: 203, totalSold: 156, tags: ['sony', 'headphones', 'wireless'] },
      { name: 'MacBook Air M3', description: 'Apple MacBook Air with M3 chip, 13-inch Liquid Retina display, up to 18-hour battery.', price: 114900, originalPrice: 119900, category: 'Electronics', stock: 8, seller: seller1._id, avgRating: 4.9, numReviews: 56, totalSold: 43, tags: ['apple', 'laptop', 'macbook'] },
      { name: 'OnePlus Nord 3', description: 'Powerful 5G smartphone with 50MP camera, Dimensity 9000 chip and 80W fast charging.', price: 33999, originalPrice: 36999, category: 'Electronics', stock: 45, seller: seller1._id, avgRating: 4.4, numReviews: 178, totalSold: 210, tags: ['oneplus', 'android', '5g'] },
      // Fashion
      { name: 'Men\'s Denim Jacket', description: 'Slim-fit washed denim jacket. Available in S, M, L, XL. Machine washable.', price: 1499, originalPrice: 2499, category: 'Fashion', stock: 50, seller: seller2._id, avgRating: 4.3, numReviews: 91, totalSold: 320, tags: ['jacket', 'denim', 'men'] },
      { name: 'Women\'s Floral Kurta', description: 'Beautiful printed cotton kurta, perfect for casual and festive occasions.', price: 899, originalPrice: 1499, category: 'Fashion', stock: 75, seller: seller2._id, avgRating: 4.5, numReviews: 143, totalSold: 487, tags: ['kurta', 'women', 'ethnic'] },
      { name: 'Nike Air Max 270', description: 'Nike Air Max 270 with large Air unit for all-day comfort. Sizes 6-12.', price: 12995, originalPrice: 14995, category: 'Fashion', stock: 25, seller: seller2._id, avgRating: 4.7, numReviews: 267, totalSold: 198, tags: ['nike', 'shoes', 'sneakers'] },
      // Books
      { name: 'Atomic Habits', description: 'James Clear\'s life-changing book on building good habits and breaking bad ones.', price: 399, originalPrice: 550, category: 'Books', stock: 100, seller: seller1._id, avgRating: 4.9, numReviews: 512, totalSold: 876, tags: ['self-help', 'habits', 'productivity'] },
      { name: 'The Alchemist', description: 'Paulo Coelho\'s masterpiece about following your dreams. Bestseller worldwide.', price: 249, originalPrice: 350, category: 'Books', stock: 150, seller: seller1._id, avgRating: 4.8, numReviews: 789, totalSold: 1234, tags: ['fiction', 'inspirational', 'classic'] },
      // Sports
      { name: 'Yonex Badminton Racket', description: 'Yonex Nanoray 7000 lightweight racket for intermediate players. Includes bag.', price: 2499, originalPrice: 3499, category: 'Sports', stock: 35, seller: seller1._id, avgRating: 4.6, numReviews: 89, totalSold: 134, tags: ['badminton', 'yonex', 'racket'] },
      { name: 'Nivia Football', description: 'FIFA approved match ball, size 5. Suitable for all weather conditions.', price: 799, originalPrice: 999, category: 'Sports', stock: 60, seller: seller1._id, avgRating: 4.4, numReviews: 56, totalSold: 212, tags: ['football', 'nivia', 'outdoor'] },
      // Home
      { name: 'Philips Air Fryer', description: '4.1L digital air fryer with 14 presets. Up to 90% less fat. Easy clean basket.', price: 7499, originalPrice: 9999, category: 'Home', stock: 20, seller: seller1._id, avgRating: 4.7, numReviews: 334, totalSold: 267, tags: ['philips', 'kitchen', 'airfryer'] },
      { name: 'Bamboo Bed Sheet Set', description: '100% organic bamboo 3-piece bed sheet set. Queen size. Super soft and breathable.', price: 2199, originalPrice: 3499, category: 'Home', stock: 40, seller: seller2._id, avgRating: 4.5, numReviews: 123, totalSold: 189, tags: ['bedsheet', 'bamboo', 'organic'] },
      // Food
      { name: 'Millet Trail Mix', description: '500g premium dry fruits and millet trail mix. No added sugar, high protein snack.', price: 349, originalPrice: 449, category: 'Food', stock: 200, seller: seller1._id, avgRating: 4.3, numReviews: 67, totalSold: 445, tags: ['healthy', 'snacks', 'millet'] },
      // Beauty
      { name: 'Forest Essentials Face Wash', description: 'Ayurvedic face wash with neem and tulsi. Suitable for all skin types. 100ml.', price: 795, originalPrice: 995, category: 'Beauty', stock: 80, seller: seller2._id, avgRating: 4.6, numReviews: 178, totalSold: 290, tags: ['ayurvedic', 'facewash', 'natural'] },
    ];

    const products = await Product.insertMany(productsData);
    console.log(`📦 Created ${products.length} products`);

    // ── Create Sample Orders ──────────────────────────────────────────────────
    const order1 = await Order.create({
      buyer: buyer1._id,
      items: [
        { product: products[8]._id, name: products[8].name, image: '', quantity: 2, price: products[8].price },
        { product: products[9]._id, name: products[9].name, image: '', quantity: 1, price: products[9].price },
      ],
      subtotal: products[8].price * 2 + products[9].price,
      deliveryFee: 0,
      total: products[8].price * 2 + products[9].price,
      address: '42, MG Road, Bengaluru, Karnataka - 560001',
      paymentMethod: 'cod',
      status: 'delivered',
      statusHistory: [
        { status: 'pending', note: 'Order placed' },
        { status: 'confirmed', note: 'Payment confirmed' },
        { status: 'shipped', note: 'Dispatched via Delhivery' },
        { status: 'delivered', note: 'Delivered successfully' },
      ],
    });

    const order2 = await Order.create({
      buyer: buyer1._id,
      items: [
        { product: products[0]._id, name: products[0].name, image: '', quantity: 1, price: products[0].price },
      ],
      subtotal: products[0].price,
      deliveryFee: 0,
      total: products[0].price,
      address: '7, Juhu Beach Road, Mumbai, Maharashtra - 400049',
      paymentMethod: 'online',
      paymentStatus: 'paid',
      status: 'shipped',
      statusHistory: [
        { status: 'pending', note: 'Order placed' },
        { status: 'confirmed', note: 'Payment received' },
        { status: 'shipped', note: 'Out for delivery' },
      ],
    });

    console.log('🛒 Created sample orders');

    console.log('\n✅ ═══════════════════════════════════════════════');
    console.log('   SEED COMPLETE! Test Credentials:');
    console.log('   Admin  → admin@bmart.com  / admin123');
    console.log('   Seller → seller@bmart.com / seller123');
    console.log('   Buyer  → buyer@bmart.com  / buyer123');
    console.log('═══════════════════════════════════════════════\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
};

seed();
