import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [
    {
      id: 'ORD-12345',
      date: new Date().toISOString(),
      status: 'Delivered',
      totalAmount: 12598,
      items: [
        { id: 101, title: 'iPhone 17 Pro Max', price: 5699, quantity: 2, image: 'https://www.myimaginestore.com/media/catalog/product/cache/4a48ac28cbb6e9c41470e5be5a6d3043/i/p/iphone_17_pro_cosmic_orange_pdp_image_position_1__en-in_1.jpg' },
        { id: 109, title: 'AirPods Pro (3rd Gen)', price: 1099, quantity: 1, image: 'https://s3.ap-south-1.amazonaws.com/shop.unicorn/full/9131421c2489328a66c8307c3.jpg' }
      ],
      shippingAddress: {
        fullName: 'Jasim Ahmed',
        phone: '+974 5555 1234',
        street: 'Al Corniche St',
        building: 'West Bay Tower 4',
        city: 'Doha'
      },
      paymentMethod: 'Credit Card'
    }
  ],
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    addOrder: (state, action) => {
      const newOrder = {
        ...action.payload,
        id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
        date: new Date().toISOString(),
        status: 'Processing',
      };
      state.orders.unshift(newOrder); // Add to beginning of list
    },
  },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;
