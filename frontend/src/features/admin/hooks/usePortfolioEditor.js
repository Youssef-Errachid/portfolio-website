import { useContext } from 'react';
import { AdminEditorContext } from '../context/AdminEditorContext';

export function usePortfolioEditor() {
  const context = useContext(AdminEditorContext);
  if (!context) {
    throw new Error('usePortfolioEditor must be used inside AdminEditorProvider');
  }
  return context;
}
