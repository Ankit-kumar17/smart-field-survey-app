import React, { createContext, useContext, useState, useEffect } from 'react';

// Define the shape of a single Survey
export interface Survey {
  id: string;
  siteName: string;
  clientName: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  date: string;
  photoUri?: string;
  photoTime?: string;
  location?: {
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null;
  contact?: {
    name: string;
    number: string;
  } | null;
  notes?: string;
  createdAt: string;
}

// Define the shape of the Context State
interface SurveyContextType {
  surveys: Survey[];
  currentSurvey: Partial<Survey>;
  updateCurrentSurvey: (fields: Partial<Survey>) => void;
  resetCurrentSurvey: () => void;
  submitCurrentSurvey: () => { success: boolean; error?: string };
  deleteSurvey: (id: string) => void;
  profilePhoto: string | null;
  setProfilePhoto: (uri: string | null) => void;
}

const SurveyContext = createContext<SurveyContextType | undefined>(undefined);

// Initial state for a new survey draft
const initialDraft: Partial<Survey> = {
  siteName: '',
  clientName: '',
  description: '',
  priority: 'Medium',
  date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
  photoUri: undefined,
  photoTime: undefined,
  location: null,
  contact: null,
  notes: '',
};

export const SurveyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [currentSurvey, setCurrentSurvey] = useState<Partial<Survey>>(initialDraft);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  // Add some mock data initially so the dashboard and history are not empty
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    setSurveys([
      {
        id: 'SRV-8942-A',
        siteName: 'Metro Station Phase 3',
        clientName: 'City Transit Corp',
        description: 'Routine foundation inspection and structural cracking check.',
        priority: 'High',
        date: today,
        photoUri: undefined,
        photoTime: undefined,
        location: { latitude: 28.6139, longitude: 77.2090, accuracy: 12.4 },
        contact: { name: 'Rohan Sharma', number: '+91 98765 43210' },
        notes: 'Crack width measured at 2.4mm. Recommending immediate reinforcement.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'SRV-4122-B',
        siteName: 'Greenwood Apartments',
        clientName: 'Skyline Builders',
        description: 'Wiring inspection for Wing B and drainage check.',
        priority: 'Medium',
        date: yesterday,
        photoUri: undefined,
        photoTime: undefined,
        location: { latitude: 28.5355, longitude: 77.3910, accuracy: 8.1 },
        contact: { name: 'Priya Patel', number: '+91 87654 32109' },
        notes: 'Electrical conduits are properly aligned. Drainage layout approved.',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      }
    ]);
  }, []);

  // Update specific fields of the draft survey
  const updateCurrentSurvey = (fields: Partial<Survey>) => {
    setCurrentSurvey((prev) => ({
      ...prev,
      ...fields,
    }));
  };

  // Reset the draft survey to default values
  const resetCurrentSurvey = () => {
    setCurrentSurvey({
      ...initialDraft,
      date: new Date().toISOString().split('T')[0],
    });
  };

  // Submit the active survey draft to the history list
  const submitCurrentSurvey = () => {
    if (!currentSurvey.siteName || !currentSurvey.clientName || !currentSurvey.description) {
      return { success: false, error: 'Required fields are missing' };
    }

    const newSurvey: Survey = {
      id: `SRV-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      siteName: currentSurvey.siteName,
      clientName: currentSurvey.clientName,
      description: currentSurvey.description,
      priority: currentSurvey.priority || 'Medium',
      date: currentSurvey.date || new Date().toISOString().split('T')[0],
      photoUri: currentSurvey.photoUri,
      photoTime: currentSurvey.photoTime,
      location: currentSurvey.location,
      contact: currentSurvey.contact,
      notes: currentSurvey.notes,
      createdAt: new Date().toISOString(),
    };

    setSurveys((prev) => [newSurvey, ...prev]);
    resetCurrentSurvey();
    return { success: true };
  };

  // Delete a survey from history
  const deleteSurvey = (id: string) => {
    setSurveys((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <SurveyContext.Provider
      value={{
        surveys,
        currentSurvey,
        updateCurrentSurvey,
        resetCurrentSurvey,
        submitCurrentSurvey,
        deleteSurvey,
        profilePhoto,
        setProfilePhoto,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
};

export const useSurveys = () => {
  const context = useContext(SurveyContext);
  if (context === undefined) {
    throw new Error('useSurveys must be used within a SurveyProvider');
  }
  return context;
};
