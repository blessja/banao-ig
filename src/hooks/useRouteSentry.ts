import * as Sentry from '@sentry/nextjs';
import { usePathname } from 'next/navigation';

type SeverityLevel = 'fatal' | 'error' | 'warning' | 'log' | 'info' | 'debug';

export function useRouteSentry(routeName: string) {
  const pathname = usePathname();
  
  const isTargetRoute = pathname && pathname.includes(routeName);
  
  const captureRouteError = (
    error: any,
    context: Record<string, any> = {},
    level: SeverityLevel = 'error'
  ) => {
    if (!isTargetRoute) return;
    
    // console.log("Error captured on route:", pathname, routeName);
    
    Sentry.withScope((scope) => {
      scope.setTag('route', routeName);
      scope.setTag('pathname', pathname);
      
      Object.entries(context).forEach(([key, value]) => {
        scope.setExtra(key, value);
      });
      
      scope.setLevel(level);
      
      if (error instanceof Error) {
        Sentry.captureException(error);
      } else {
        Sentry.captureMessage(String(error));
      }
    });
  };

  return { captureRouteError };
}