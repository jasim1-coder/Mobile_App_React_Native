import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  addresses: [
    {
      id: '1',
      label: 'Home',
      fullName: 'Jasim Ahmed',
      phone: '+974 5555 1234',
      street: 'Al Corniche St',
      building: 'West Bay Tower 4',
      city: 'Doha',
      isDefault: true,
    },
    {
      id: '2',
      label: 'Office',
      fullName: 'Jasim Ahmed',
      phone: '+974 4444 5678',
      street: 'Lusail Expressway',
      building: 'Marina District Bldg 12',
      city: 'Lusail',
      isDefault: false,
    }
  ],
  status: 'idle',
};

const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    addAddress: (state, action) => {
      const newAddress = { ...action.payload, id: Date.now().toString() };
      if (newAddress.isDefault) {
        state.addresses.forEach(addr => addr.isDefault = false);
      }
      state.addresses.push(newAddress);
    },
    updateAddress: (state, action) => {
      const index = state.addresses.findIndex(addr => addr.id === action.payload.id);
      if (index !== -1) {
        if (action.payload.isDefault) {
          state.addresses.forEach(addr => addr.isDefault = false);
        }
        state.addresses[index] = action.payload;
      }
    },
    deleteAddress: (state, action) => {
      state.addresses = state.addresses.filter(addr => addr.id !== action.payload);
    },
    setDefaultAddress: (state, action) => {
      state.addresses.forEach(addr => {
        addr.isDefault = addr.id === action.payload;
      });
    },
  },
});

export const { addAddress, updateAddress, deleteAddress, setDefaultAddress } = addressSlice.actions;
export default addressSlice.reducer;
