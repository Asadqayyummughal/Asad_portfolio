import { useFirebaseContent } from './FirebaseContentContext';

/** Compatibility hook for sections that consume the shared Firebase content. */
export const useContent = () => {
  const { content, updateContent, isLoading } = useFirebaseContent();
  return { content, updateContent, isLoading };
};
