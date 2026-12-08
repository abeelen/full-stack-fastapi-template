import { queryOptions } from "@tanstack/vue-query"

import { ItemsService, UsersService } from "@/client"

// Query keys are centralised so that invalidations never drift from the queries.
export const queryKeys = {
  currentUser: ["currentUser"] as const,
  users: ["users"] as const,
  items: ["items"] as const,
}

export const currentUserQuery = () =>
  queryOptions({
    queryKey: queryKeys.currentUser,
    queryFn: async () => (await UsersService.readUserMe()).data,
  })

export const usersQuery = () =>
  queryOptions({
    queryKey: queryKeys.users,
    queryFn: async () => (await UsersService.readUsers({ query: { skip: 0, limit: 100 } })).data,
  })

export const itemsQuery = () =>
  queryOptions({
    queryKey: queryKeys.items,
    queryFn: async () => (await ItemsService.readItems({ query: { skip: 0, limit: 100 } })).data,
  })
