import { useState } from 'react';

const DEFAULT_VALUES = {
  invitations: false,
  replies: false,
  reminders: false,
  remindersOptions: {
    oneHour: false,
    oneDay: false,
    oneWeek: false,
  },
};

export const useData = () => {
  const [form, setForm] = useState(DEFAULT_VALUES);

  const onChange = (key: keyof typeof DEFAULT_VALUES) => (value: boolean) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return { onChange, form, setForm };
};
