import { useEffect } from "react";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import NProgress from "../utils/progress";

export default function QueryProgress() {
  const fetching = useIsFetching();
  const mutating = useIsMutating();

  useEffect(() => {
    if (fetching + mutating > 0) {
      NProgress.start();
      return;
    }

    NProgress.done();
  }, [fetching, mutating]);

  useEffect(
    () => () => {
      NProgress.done(true);
    },
    [],
  );

  return null;
}
