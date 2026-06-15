import {
	Box,
	Button,
	Flex,
	HStack,
	Image,
	Radio,
	RadioGroup,
	Spacer,
	Stack,
	Text,
	VStack,
} from '@chakra-ui/react';
import { Select } from 'antd';
import { nanoid } from 'nanoid';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../actions/cartActions';
import {
	getAllBases,
	getAllCheese,
	getAllSauces,
	getAllToppings,
} from '../../actions/myoPizzaAction';

export default function MyoPizzaDisplay() {
	const { Option } = Select;
	const dispatch = useDispatch();
	const basestate = useSelector((state) => state.getAllBases);
	const saucestate = useSelector((state) => state.getAllSauces);
	const toppingstate = useSelector((state) => state.getAllToppings);
	const cheesestate = useSelector((state) => state.getAllCheese);
	const [cheesee, setCheese] = useState('');
	const [tags, setTags] = useState([]);
	const [sauce, setSauce] = useState('');
	const [basename, setBasename] = useState('');
	const [cartItem, setCartItem] = useState({
		name: 'Make your Own Pizza',
		_id: '',
		image: 'https://cdn.pixabay.com/photo/2012/04/01/16/39/chefs-hat-23436__340.png',
		description: '',
		varient: '',
		quantity: 1,
		prices: 0,
	});

	const { bases } = basestate;
	const { sauces } = saucestate;
	const { toppings } = toppingstate;
	const { cheese } = cheesestate;

	useEffect(() => {
		dispatch(getAllBases());
		dispatch(getAllToppings());
		dispatch(getAllSauces());
		dispatch(getAllCheese());
	}, [dispatch]);

	// Dynamic Price Calculation
	useEffect(() => {
		let basePriceOfSize = 0;
		if (cartItem.varient === 'small') {
			basePriceOfSize = 200;
		} else if (cartItem.varient === 'medium') {
			basePriceOfSize = 300;
		} else if (cartItem.varient === 'large') {
			basePriceOfSize = 400;
		}

		let extraBasePrice = 0;
		if (basename && bases && bases.length > 0) {
			const selectedBase = bases.find((b) => b.name === basename);
			if (
				selectedBase &&
				selectedBase.prices &&
				selectedBase.prices[0] &&
				cartItem.varient
			) {
				extraBasePrice =
					Number(selectedBase.prices[0][cartItem.varient]) || 0;
			}
		}

		const totalPricePerPizza = basePriceOfSize + extraBasePrice;
		const totalOrderPrice = totalPricePerPizza * cartItem.quantity;

		setCartItem((prev) => {
			if (prev.prices !== totalOrderPrice) {
				return { ...prev, prices: totalOrderPrice };
			}
			return prev;
		});
	}, [cartItem.varient, cartItem.quantity, basename, bases]);

	return (
		<Flex justifyContent='center'>
			<VStack margin={5}>
				<Box
					borderRadius='25px'
					borderWidth='3px'
					borderColor='#b33030'
					padding='10px'
				>
					<Image
						src='https://www.crustys.com/wp-content/uploads/2019/01/make_your_own_pizza.jpg'
						borderTopRadius='25px'
					></Image>
					<Box padding='5px'>
						<Text fontSize='3xl' textAlign='center'>
							Create your own Pizza!!
						</Text>
						<HStack>
							<Text padding='10px' fontSize='2xl'>
								SIZE
							</Text>
							<Spacer />
							<Text padding='10px' fontSize='2xl'>
								PRICE:-{cartItem?.prices}
							</Text>
						</HStack>
						<RadioGroup
							value={cartItem.varient}
							onChange={(value) => {
								setCartItem((prev) => ({ ...prev, varient: value }));
							}}
						>
							<Stack direction='row'>
								<Radio value='small'>Small</Radio>
								<Radio value='medium'>Medium</Radio>
								<Radio value='large'>Large</Radio>
							</Stack>
						</RadioGroup>
						<Text padding='10px' fontSize='2xl'>
							Select one base :-
						</Text>
						<Select
							style={{ width: '100%' }}
							placeholder='Select option'
							value={basename || undefined}
							onChange={(value) => {
								setBasename(value);
							}}
						>
							{bases.map((base) => (
								<Option key={base.name} value={base.name}>
									{base.name}
									{cartItem.varient
										? ` | ${base.prices[0][cartItem.varient]}/-`
										: ''}
								</Option>
							))}
						</Select>
						<Text padding='10px' fontSize='2xl'>
							Select any 3 toppings:-
						</Text>
						<Select
							onChange={(value) => {
								if (value?.length > 3) {
									alert('Cannot select more than 3 toppings');
								} else {
									setTags(value);
								}
							}}
							value={tags}
							maxTagCount={3}
							mode='tags'
							style={{ width: '100%' }}
							placeholder='Tags Mode'
						>
							{toppings.map((topping) => (
								<Option key={topping.name} value={topping.name}>
									{topping.name}
								</Option>
							))}
						</Select>
						<Text padding='10px' fontSize='2xl'>
							Select sauce of your choice :-
						</Text>
						<Select
							style={{ width: '100%' }}
							placeholder='Select option'
							value={sauce || undefined}
							onChange={(value) => setSauce(value)}
						>
							{sauces.map((s) => (
								<Option key={s.name} value={s.name}>
									{s.name}
								</Option>
							))}
						</Select>
						<Text padding='10px' fontSize='2xl'>
							Select cheese of your choice:-
						</Text>
						<Select
							style={{ width: '100%' }}
							placeholder='Select option'
							value={cheesee || undefined}
							onChange={(value) => setCheese(value)}
						>
							{cheese.map((ch) => (
								<Option key={ch.name} value={ch.name}>
									{ch.name}
								</Option>
							))}
						</Select>

						<Text padding='10px' fontSize='2xl'>
							Quantity:-
						</Text>
						<Select
							style={{ width: '100%' }}
							placeholder='Select option'
							value={cartItem.quantity}
							onChange={(value) => {
								setCartItem((prev) => ({ ...prev, quantity: value }));
							}}
						>
							{[...Array(10).keys()].map((x, i) => (
								<Option key={i + 1} value={i + 1}>
									{i + 1}
								</Option>
							))}
						</Select>

						<Button
							marginTop='15px'
							width='25%'
							backgroundColor=' #b33030'
							color='white'
							onClick={() => {
								if (!cartItem.varient) {
									alert('Please select a pizza size');
									return;
								}
								if (!basename) {
									alert('Please select a pizza base');
									return;
								}
								if (!sauce) {
									alert('Please select a sauce');
									return;
								}
								if (!cheesee) {
									alert('Please select a cheese option');
									return;
								}

								const uniqueId = nanoid(24);
								const description = `${basename}, ${tags.join(' , ')}, ${sauce}, ${cheesee}`;
								const finalCartItem = {
									...cartItem,
									_id: uniqueId,
									description: description,
								};

								dispatch(addToCart(finalCartItem, finalCartItem.quantity, finalCartItem.varient));
								alert('Pizza added to cart!');
							}}
						>
							Add to Cart
						</Button>
					</Box>
				</Box>
			</VStack>
		</Flex>
	);
}
