'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';

/**
 * AdminGuard Component
 * Provides client-side route protection for admin-only pages.
 * * Note: This is for UX/Navigation purposes. Always enforce
 * server-side authorization for sensitive data and operations.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { currentUser, isLoading } = useStore();
  const router = useRouter();

  useEffect(() => {
    // Only redirect if authentication check is complete and user is not admin
    if (!isLoading && (!currentUser || currentUser.email !== 'admin@invest.com')) {
      router.replace('/dashboard');
    }
  }, [currentUser, isLoading, router]);

  // Prevent rendering if not authorized or while loading
  if (isLoading || !currentUser || currentUser.email !== 'admin@invest.com') {
    return null; // Can be replaced with a <LoadingSpinner />
  }

  return <>{children}</>;
}
