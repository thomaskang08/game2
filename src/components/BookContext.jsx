import { createContext, useContext } from 'react';

const BookContext = createContext(null);

export const useBookContext = () => {
  const context = useContext(BookContext);
  return context;
};

export default BookContext;
