type VoteItemProps = {
  title: string;
  votes: number;
  onVote: () => void;
};

export default function VoteItem({
  title,
  votes,
  onVote,
}: VoteItemProps) {
  return (
    <div className="vote-item">
      <h2>{title}</h2>
      <p>Votes: {votes}</p>

      <button onClick={onVote}>Vote</button>
    </div>
  );
}