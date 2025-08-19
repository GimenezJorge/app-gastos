// contexts/AuthContext.tsx
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { ToastContextType } from '@/constants/interfaces';
import { Notif } from '@/components/toast-vfiori/toast';
import { IStatus } from '@/constants/enums';

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// 3. Crear el Provider
export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [status, setStatus] = useState<IStatus>(IStatus.error);
  const [text, setText] = useState<string>('');

  const showToast = (status: IStatus, text: string) => {
    setStatus(status);
    setText(text);
    setIsVisible(true);

    // Ocultar automáticamente después de 3 segundos (opcional)
    setTimeout(() => setIsVisible(false), 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast, text, status }}>
      {children}
      <Notif status={status} text={text} isVisible={isVisible} />
    </ToastContext.Provider>
  );
};

// 4. Hook personalizado para consumir el contexto
export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast debe usarse dentro de un ToastProvider');
  }
  return context;
};