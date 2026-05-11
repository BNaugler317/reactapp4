import { create } from "zustand";

type VoteItem = {
  id: number;
  title: string;
  votes: number;
};

type VoteStore = {
  items: VoteItem[];
  voteItem: (id: number) => void;
};

 export const useStore = create<VoteStore>((set) => ({
    items: [
              { id: 1, title: "Dragon ball Z", votes: 5 },
              { id: 2, title: "Pokemon", votes: 3 },
              { id: 3, title: "Digimon", votes: 10 },
            ],
  
  voteItem: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
      item.id === id
        ? {...item, votes: item.votes + 1}
      : item
    ),
    })),
  }));

 

