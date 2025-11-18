// routerService.ts
import { NextRouter } from "next/router"; // You can use this if you have the older routing structure

let globalRouter: NextRouter | null = null;

export const setGlobalRouter = (router: NextRouter) => {
  globalRouter = router;
};

export const getGlobalRouter = (): NextRouter => {
  if (!globalRouter) {
    throw new Error("Router is not initialized. Make sure to call setGlobalRouter in a component.");
  }
  return globalRouter;
};
