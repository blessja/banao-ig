'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button'; 

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function InterviewErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    Sentry.captureException(error, {
      tags: {
        route: 'interview',
        component: 'VideoComponent',
      },
      extra: {
        errorMessage: error.message,
        errorStack: error.stack,
        errorDigest: error.digest,
      },
    });
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-screen p-4">
      <h2 className="text-2xl font-semibold mb-4">Something went wrong during your interview</h2>
      <p className="text-center mb-6">
        We&apos;ve been notified about this issue and are working to fix it.
      </p>
      <div className="flex gap-4">
        <Button onClick={reset} variant="default">
          Try again
        </Button>
        <Button onClick={() => window.location.href = '/'} variant="outline">
          Return home
        </Button>
      </div>
    </div>
  );
}