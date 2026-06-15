const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Models
const Pizza = require('./models/pizzaModel');
const Bases = require('./models/bases');
const Toppings = require('./models/toppings');
const Sauce = require('./models/sauces');
const Cheese = require('./models/cheese');
const { User } = require('./models/user');

const defaultPizzas = [
	{
		name: 'Margherita',
		category: 'veg',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 150, 'medium': 250, 'large': 350 }],
		image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop',
		description: 'Classic Margherita pizza with fresh mozzarella and basil leaves'
	},
	{
		name: 'Pepperoni',
		category: 'nonveg',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 200, 'medium': 350, 'large': 500 }],
		image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop',
		description: 'Loaded with classic pepperoni slice & extra mozzarella cheese'
	},
	{
		name: 'Farmhouse',
		category: 'veg',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 180, 'medium': 300, 'large': 420 }],
		image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=600&auto=format&fit=crop',
		description: 'Delightful combination of onion, capsicum, tomato & mushroom'
	}
];

const defaultBases = [
	{
		name: 'Thin Crust',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 30, 'medium': 50, 'large': 70 }],
		stock: 100
	},
	{
		name: 'Double Cheese Burst',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 60, 'medium': 90, 'large': 120 }],
		stock: 100
	},
	{
		name: 'Pan Pizza',
		varients: ['small', 'medium', 'large'],
		prices: [{ 'small': 40, 'medium': 70, 'large': 100 }],
		stock: 100
	}
];

const defaultToppings = [
	{ name: 'Mushrooms', stock: 100 },
	{ name: 'Onions', stock: 100 },
	{ name: 'Capsicum', stock: 100 },
	{ name: 'Olives', stock: 100 },
	{ name: 'Paneer', stock: 100 },
	{ name: 'Pepperoni', stock: 100 }
];

const defaultSauces = [
	{ name: 'Marinara', stock: 100 },
	{ name: 'Pesto', stock: 100 },
	{ name: 'Barbeque', stock: 100 }
];

const defaultCheese = [
	{ name: 'Mozzarella', stock: 100 },
	{ name: 'Cheddar', stock: 100 },
	{ name: 'Parmesan', stock: 100 }
];

async function seedDatabase() {
	try {
		// 1. Pizzas
		const pizzaCount = await Pizza.countDocuments({});
		if (pizzaCount === 0) {
			console.log('Seeding default pizzas...');
			await Pizza.insertMany(defaultPizzas);
		}

		// 2. Bases
		const basesCount = await Bases.countDocuments({});
		if (basesCount === 0) {
			console.log('Seeding default bases...');
			await Bases.insertMany(defaultBases);
		}

		// 3. Toppings
		const toppingsCount = await Toppings.countDocuments({});
		if (toppingsCount === 0) {
			console.log('Seeding default toppings...');
			await Toppings.insertMany(defaultToppings);
		}

		// 4. Sauces
		const saucesCount = await Sauce.countDocuments({});
		if (saucesCount === 0) {
			console.log('Seeding default sauces...');
			await Sauce.insertMany(defaultSauces);
		}

		// 5. Cheese
		const cheeseCount = await Cheese.countDocuments({});
		if (cheeseCount === 0) {
			console.log('Seeding default cheese...');
			await Cheese.insertMany(defaultCheese);
		}

		// 6. Users
		const userCount = await User.countDocuments({});
		if (userCount === 0) {
			console.log('Seeding default users...');
			const saltRounds = Number(process.env.SALT) || 10;
			const salt = await bcrypt.genSalt(saltRounds);

			const adminPassword = await bcrypt.hash('AdminPassword@123', salt);
			const userPassword = await bcrypt.hash('UserPassword@123', salt);

			await User.create([
				{
					firstName: 'Admin',
					lastName: 'User',
					email: 'admin@pizza.com',
					password: adminPassword,
					address: '123 Admin St',
					verified: true,
					role: 'admin'
				},
				{
					firstName: 'John',
					lastName: 'Doe',
					email: 'user@pizza.com',
					password: userPassword,
					address: '456 Main St',
					verified: true,
					role: 'user'
				}
			]);
		}

		console.log('Database seeding check completed successfully.');
	} catch (seedErr) {
		console.error('Error seeding database:', seedErr);
	}
}

module.exports = async () => {
	const connectionParams = {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	};
	try {
		await mongoose.connect(process.env.DB, connectionParams);
		console.log('connected to database successfully');
		await seedDatabase();
	} catch (error) {
		console.log('could not connect to DB');
		console.log(error);
	}
};
