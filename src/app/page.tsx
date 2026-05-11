"use client";

import VoteList from "@/components/VoteList";
import { useStore } from "@/state/useVoteStore";

export default function Home() {

  // get items from zustand
  const items = useStore((state) => state.items);
  const voteItem = useStore((state) => state.voteItem);

  return (
    <main className="app">
      <h1>Vote for your favourite Anime</h1>
      
      <VoteList items={items} onVote={voteItem} />
    </main>
  );
}




