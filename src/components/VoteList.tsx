import VoteItem from "@/components/VoteItem"

type VoteItem = {
  id: number;
  title: string;
  votes: number;
};

type VoteListProps = {
  items: VoteItem[];
  onVote: (id: number) => void;
};

export default function VoteList( {
  items,
  onVote,
}: VoteListProps) {
 
  return (
    <div className="vote-list">
      {items.map((item) => (
        <VoteItem key={item.id} title={item.title} votes={item.votes} onVote={() => onVote(item.id)}/>
      ))}
    </div>
  ); 
}
  