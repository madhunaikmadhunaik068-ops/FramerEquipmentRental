import API from './api';

export const getAllEquipment = () => API.get('/equipment');
export const addEquipment = (data) => API.post('/equipment', data);
export const deleteEquipment = (id) => API.delete(`/equipment/${id}`);
