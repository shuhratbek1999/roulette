import { QueryClient, QueryClientProvider } from '@tanstack/react-query'


const queryClient = new QueryClient({
 defaultOptions: {
  queries: {
   staleTime: 60 * 1000,       // 1 minute cache fresh time - no refetch for 1 min
   cacheTime: 5 * 60 * 1000,   // 5 minutes cache lifespan after stale
   retry: 2,                   // retry once on failure (you can set to false if you want)
   refetchOnWindowFocus: true, // disable refetch on window focus to reduce network usage
   refetchOnReconnect: true,   // refetch on reconnect for fresh data after offline
   refetchInterval: false,     // disable polling; set to ms if you want auto refresh
   keepPreviousData: true,     // useful for pagination to keep old data until new arrives
  },
 },
});

export default function ReactQueryProvider({ children }){
 return (
  <QueryClientProvider client={queryClient}>
   {children}
  </QueryClientProvider>
 )
}
