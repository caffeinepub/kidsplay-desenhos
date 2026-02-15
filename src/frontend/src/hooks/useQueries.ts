import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Cartoon, Profile, SubscriptionType } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<Profile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useCreateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.createProfile(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    }
  });
}

export function useUpdateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProfile(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    }
  });
}

export function useGetAllCartoons() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, Cartoon]>>({
    queryKey: ['cartoons'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCartoons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCartoon(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Cartoon>({
    queryKey: ['cartoon', id],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCartoon(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetFavoriteCartoons() {
  const { actor, isFetching } = useActor();

  return useQuery<Cartoon[]>({
    queryKey: ['favoriteCartoons'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFavoriteCartoons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFavoriteCartoon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (cartoonId: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.favoriteCartoon(cartoonId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favoriteCartoons'] });
      queryClient.invalidateQueries({ queryKey: ['cartoons'] });
    }
  });
}

export function useUnfavoriteCartoon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (cartoonId: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.unfavoriteCartoon(cartoonId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favoriteCartoons'] });
      queryClient.invalidateQueries({ queryKey: ['cartoons'] });
    }
  });
}

export function useUpgradeToPremium() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (subscriptionType: SubscriptionType) => {
      if (!actor) throw new Error('Actor not available');
      return actor.upgradeToPremium(subscriptionType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    }
  });
}

export function useDowngradeFromPremium() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.downgradeFromPremium();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    }
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCartoon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      title: string;
      description: string;
      thumbnailPath: string;
      videoUrl: string;
      category: string;
      isPremiumExclusiveContent: boolean;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCartoon(
        params.title,
        params.description,
        params.thumbnailPath,
        params.videoUrl,
        params.category,
        params.isPremiumExclusiveContent
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cartoons'] });
    }
  });
}

export function useUpdateCartoon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      id: string;
      title: string;
      description: string;
      thumbnailPath: string;
      videoUrl: string;
      category: string;
      isPremiumExclusiveContent: boolean;
    }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateCartoon(
        params.id,
        params.title,
        params.description,
        params.thumbnailPath,
        params.videoUrl,
        params.category,
        params.isPremiumExclusiveContent
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cartoons'] });
      queryClient.invalidateQueries({ queryKey: ['cartoon'] });
    }
  });
}

export function useRemoveCartoon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.removeCartoon(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cartoons'] });
    }
  });
}
