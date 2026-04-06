import API from './api';

export const getAllRentals = () => API.get('/rentals');
export const createRental = (data) => API.post('/rentals', data);
export const returnRental = (id) => API.put(`/rentals/${id}/return`);
