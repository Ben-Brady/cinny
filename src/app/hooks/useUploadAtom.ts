import { useMemo } from 'react';
import { createUploadAtom, TUploadAtom } from '../state/upload';
import type { TUploadContent } from '../utils/matrix';

export const useUploadAtom = (file: TUploadContent | undefined): TUploadAtom | undefined => {
  const atom = useMemo(() => {
    if (file) return createUploadAtom(file);
    return undefined;
  }, [file]);

  return atom;
};

