export type Question = {
  id: number;
  text: string;
  options: {
    label: string;
    value: number;
  }[];
};

const defaultOptions = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];

export const questions: Question[] = [
  { id: 1, text: "Little interest or pleasure in doing things you usually enjoy?", options: defaultOptions },
  { id: 2, text: "Feeling irritable, frustrated, or restless?", options: defaultOptions },
  { id: 3, text: "Trouble falling asleep, staying asleep, or sleeping too much?", options: defaultOptions },
  { id: 4, text: "Feeling tired or having little energy?", options: defaultOptions },
  { id: 5, text: "Poor appetite, overeating, or significant weight changes?", options: defaultOptions },
  { id: 6, text: "Feeling bad about yourself — or that you are a failure?", options: defaultOptions },
  { id: 7, text: "Trouble concentrating on things, such as reading or following a conversation?", options: defaultOptions },
  { id: 8, text: "Moving or speaking so slowly that other people could have noticed?", options: defaultOptions },
  { id: 9, text: "Feeling nervous, anxious, or on edge?", options: defaultOptions },
  { id: 10, text: "Not being able to stop or control worrying?", options: defaultOptions },
  { id: 11, text: "Worrying too much about different things?", options: defaultOptions },
  { id: 12, text: "Trouble relaxing even when you have free time?", options: defaultOptions },
  { id: 13, text: "Being so restless that it's hard to sit still?", options: defaultOptions },
  { id: 14, text: "Becoming easily annoyed or irritable with others?", options: defaultOptions },
  { id: 15, text: "Feeling afraid, as if something awful might happen?", options: defaultOptions },
  { id: 16, text: "Feeling withdrawn or disconnected from the people you care about?", options: defaultOptions },
  { id: 17, text: "Finding it difficult to look forward to the future?", options: defaultOptions },
  { id: 18, text: "Feeling overwhelmed by your daily tasks or responsibilities?", options: defaultOptions },
  { id: 19, text: "Experiencing unexplained physical tension, like headaches or muscle aches?", options: defaultOptions },
  { id: 20, text: "Feeling lonely or isolated even when others are around?", options: defaultOptions },
];
