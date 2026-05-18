import API from "./axios";

// Add book
export const addTBR = (data) => API.post("/tbr", data);

// Get all books
export const getTBR = () => API.get("/tbr");

// Delete book
export const deleteTBR = (id) => API.delete(`/tbr/${id}`);

// Move to currently reading
export const moveToCurrent = (id) => API.put(`/tbr/${id}/move`);