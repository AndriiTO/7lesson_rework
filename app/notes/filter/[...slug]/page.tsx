import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";
import type { Tag } from "@/types/note"


export default async function NotesPage({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;
  const tag: Tag | string = slug[0];
  const client = new QueryClient();

  await client.prefetchQuery({
    queryKey: ["notes", 1, "", tag], 
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: 12,
        search: "",
        tag
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient />
    </HydrationBoundary>
  );
}




// import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
// import { fetchNotes } from "@/lib/api";
// import NotesClient from "./Notes.client";

// export default async function NotesPage() {
//   const client = new QueryClient();

//   await client.prefetchQuery({
//     queryKey: ["notes", 1, ""], 
//     queryFn: () =>
//       fetchNotes({
//         page: 1,
//         perPage: 12,
//         search: "",
//       }),
//   });

//   return (
//     <HydrationBoundary state={dehydrate(client)}>
//       <NotesClient />
//     </HydrationBoundary>
//   );
// }















// import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
// import { fetchNoteById } from "@/lib/api";
// import NotesClient from "./Notes.client";

// export default async function NotePage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   const client = new QueryClient();

//   await client.prefetchQuery({
//     queryKey: ["note", id],
//     queryFn: () => fetchNoteById(id),
//   });

//   return (
//     <HydrationBoundary state={dehydrate(client)}>
//       <NotesClient />
//     </HydrationBoundary>
//   );
// }