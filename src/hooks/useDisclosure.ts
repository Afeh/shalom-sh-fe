import { useCallback, useState } from 'react';

export function useDisclosure(initial = false) {
  const [open, setOpen] = useState(initial);

  const openDisclosure = useCallback(() => setOpen(true), []);
  const closeDisclosure = useCallback(() => setOpen(false), []);
  const toggle = useCallback(() => setOpen((value) => !value), []);

  return { open, openDisclosure, closeDisclosure, toggle };
}
