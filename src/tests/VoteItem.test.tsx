import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import VoteItem from "../components/VoteItem";

test("renders vote item correctly", () => {
  render(
    <VoteItem
      title="Pokemon"
      votes={5}
      onVote={() => {}}
    />
  );

  expect(screen.getByText("Pokemon")).toBeInTheDocument();
  expect(screen.getByText("Votes: 5")).toBeInTheDocument();
  expect(screen.getByText("Vote")).toBeInTheDocument();
});

test("calls onVote when button clicked", async () => {
  const user = userEvent.setup();

  const handleVote = vi.fn();

  render(
    <VoteItem
      title="Pokemon"
      votes={5}
      onVote={handleVote}
    />
  );

  await user.click(screen.getByText("Vote"));

  expect(handleVote).toHaveBeenCalled();
});