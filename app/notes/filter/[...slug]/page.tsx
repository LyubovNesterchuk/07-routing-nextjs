import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

export default async function NotesPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {

  const { slug = [] } = await params;
  const tag = slug[0] && slug[0] !== "all" ? slug[0] : undefined;

  const queryClient = new QueryClient();


await queryClient.prefetchQuery({
  queryKey: ["notes", { search: "", page: 1, tag: tag ?? null }],
  queryFn: () => fetchNotes("", 1, 12, tag),
});

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag ?? ""} />
    </HydrationBoundary>
  );
}

