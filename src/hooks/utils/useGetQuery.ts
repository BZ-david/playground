import { useLocation } from 'react-router-dom';

export default function useGetQuery() {
  return new URLSearchParams(useLocation().search);
}
