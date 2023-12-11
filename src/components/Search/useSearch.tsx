import { useCallback, useEffect, useRef, useState } from 'react';
import { Search } from './Search';

export const useSearch = () => {
  const [value, setValue] = useState('');

  const SearchComponent = useCallback(
    () => <Search label="Vyhledat" onChange={setValue} />,
    [setValue]
  );

  return {
    Search: SearchComponent,
    value,
  };
};
