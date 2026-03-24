import { api } from "@/lib/api";
import type { AssetConfiguration, HttpValidationError } from "@/lib/api.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateConfiguration() {
  const queryClient = useQueryClient();

  return useMutation<AssetConfiguration, HttpValidationError, AssetConfiguration>({
    mutationFn: api.createConfiguration,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["configurations"] });
    },
  });
}
