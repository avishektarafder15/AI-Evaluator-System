
import { RubricItem } from './types';

export const DEFAULT_RUBRIC: RubricItem[] = [
  {
    criterion: "Content Accuracy",
    weight: 40,
    description: "Evaluates the factual correctness and depth of the subject matter discussed."
  },
  {
    criterion: "Structure & Organization",
    weight: 20,
    description: "Evaluates how logically the arguments and sections are presented."
  },
  {
    criterion: "Clarity & Style",
    weight: 20,
    description: "Evaluates the professionalism, grammar, and readability of the writing."
  },
  {
    criterion: "Adherence to Requirements",
    weight: 20,
    description: "Evaluates if all specific instructions and formatting rules were followed."
  }
];

export const APP_VERSION = "1.0.0-Beta";
