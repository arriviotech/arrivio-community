import { toast } from 'react-hot-toast';

const baseStyle = {
  background: 'var(--bg-card)',
  color: 'var(--text-primary)',
  border: '1px solid var(--border)',
  fontFamily: 'var(--font-body), sans-serif',
};

export const notify = {
  success: (message, opts = {}) => toast.success(message, { style: baseStyle, ...opts }),
  error: (message, opts = {}) => toast.error(message, { style: baseStyle, ...opts }),
  info: (message, opts = {}) => toast(message, { style: baseStyle, ...opts }),
  dismiss: (id) => toast.dismiss(id),
};

export default notify;
