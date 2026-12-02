import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type ContentContextValue = {
  content: {
    hero?: { eyebrow: string; headline: string; sub: string; roleTitle: string; name: string };
    about?: { text: string };
    contact?: { email: string; phone: string; location: string };
    experience?: Array<{ id: number; role: string; company: string; period: string; description: string; technologies: string[] }>;
    projects?: Array<{ id: number; title: string; description: string; image: string; tags: string[]; links: { live: string; github: string } }>;
    [key: string]: any;
  };
  updateContent: (section: string, data: any) => Promise<void>;
  isLoading: boolean;
};

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<ContentContextValue['content']>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUrl = import.meta.env.PROD
      ? `${import.meta.env.BASE_URL}data.json`
      : 'http://localhost:3001/api/content';

    fetch(fetchUrl)
      .then((response) => {
        if (!response.ok) throw new Error(`Content request failed (${response.status})`);
        return response.json();
      })
      .then((data) => {
        setContent(import.meta.env.PROD ? data.content || {} : data || {});
      })
      .catch((error) => {
        console.error('Failed to load content:', error);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const updateContent = async (section: string, data: any) => {
    const newSectionData = Array.isArray(data) ? data : { ...content[section], ...data };
    setContent((previous) => ({ ...previous, [section]: newSectionData }));

    try {
      const response = await fetch('http://localhost:3001/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [section]: newSectionData }),
      });
      if (!response.ok) throw new Error(`Content save failed (${response.status})`);
    } catch (error) {
      console.error('Failed to save content:', error);
    }
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, isLoading }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within a ContentProvider');
  return context;
};
