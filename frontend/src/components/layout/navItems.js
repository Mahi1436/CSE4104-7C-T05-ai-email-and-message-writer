import { Check, History, LayoutGrid, PenLine, Reply, User } from 'lucide-react';

export const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', short: 'Home', icon: LayoutGrid },
  { to: '/write', label: 'Write', short: 'Write', icon: PenLine },
  { to: '/smart-reply', label: 'Smart Reply', short: 'Reply', icon: Reply },
  { to: '/proofread', label: 'Proofread', short: 'Proofread', icon: Check },
  { to: '/history', label: 'History', short: 'History', icon: History },
  { to: '/profile', label: 'Profile Settings', short: 'Profile', icon: User },
];
