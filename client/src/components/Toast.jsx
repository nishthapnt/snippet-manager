import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: 'bg-green-500/10 border-green-500/30 text-green-400',
    error:   'bg-red-500/10 border-red-500/30 text-red-400',
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl border 
                     text-sm shadow-xl animate-fade-in ${colors[type]}`}>
      {message}
    </div>
  );
};

export default Toast;