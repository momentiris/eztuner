import React from "react";
import { match } from "ts-pattern";

import "./index.css";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { cn } from "./lib/utils";

let baseNotes = [
  "A1",
  "A#1",
  "B1",
  "C2",
  "C#2",
  "D2",
  "D#2",
  "E2",
  "F2",
  "F#2",
  "G2",
  "G#2",
  "A2",
  "A#2",
  "B2",
  "C3",
  "C#3",
  "D3",
  "D#3",
  "E3",
  "F3",
  "F#3",
  "G3",
  "G#3",
  "A3",
  "A#3",
  "B3",
  "C4",
  "C#4",
  "D4",
  "D#4",
  "E4",
  "F4",
  "F#4",
  "G4",
  "G#4",
  "A4",
  "A#4",
  "B4",
  "C5",
];

const baseTuning = ["E2", "A2", "D3", "G3", "B3", "E4"];

function makeNoteTable(baseNotes: string[]) {
  return baseTuning.map((note) => {
    const index = baseNotes.indexOf(note);
    const range = 5;
    return baseNotes.slice(index - range, index + range + 1).reverse();
  });
}

const noteTable = makeNoteTable(baseNotes);
type Model = {
  selectedNotes: string[];
  playing: [number, number] | null;
};

type Msg =
  | {
      type: "note_selected";
      noteIndex: [number, number];
    }
  | {
      type: "note_played";
    };

type Cmd =
  | { type: "play_note"; note: [number, number] }
  | { type: "stop_note" };

function update(model: Model, msg: Msg): [Model, Cmd] {
  return match(msg)
    .returnType<[Model, Cmd]>()
    .with({ type: "note_selected" }, (v) => {
      const [stringIndex, noteIndex] = v.noteIndex;
      const pressedNote = noteTable[stringIndex][noteIndex];
      const updatedSelectedNotes = [...model.selectedNotes];
      console.log(v);
      updatedSelectedNotes[stringIndex] = pressedNote;

      return [
        { ...model, selectedNotes: updatedSelectedNotes },
        { type: "play_note", note: v.noteIndex },
      ];
    })
    .with({ type: "note_played" }, () => {
      return [model, { type: "stop_note" }];
    })
    .exhaustive();
}

type State = {
  model: Model;
  cmd: Cmd;
};

function reducer(state: State, msg: Msg): State {
  const [model, cmd] = update(state.model, msg);
  return { model, cmd };
}

export function App() {
  const [state, dispatch] = React.useReducer(reducer, {
    model: { selectedNotes: [], playing: null },
    cmd: null,
  });
  return (
    <div className="container mx-auto p-8 text-center relative z-10">
      <Card className="bg-card/50 backdrop-blur-sm border-muted">
        <CardContent className="pt-6">
          <div className={cn("grid gap-4 ", `grid-cols-6`)}>
            {noteTable.map((row, rowIndex) => (
              <div key={row.join("")} className="col-span-1 grid gap-4">
                {row.map((note, index) => (
                  <Button
                    key={`${note}-${rowIndex}`}
                    variant="outline"
                    className={cn(
                      "col-span-1",
                      true ? "bg-primary text-primary-foreground" : ""
                    )}
                    onClick={() =>
                      dispatch({
                        type: "note_selected",
                        noteIndex: [rowIndex, row.indexOf(note)],
                      })
                    }
                  >
                    <p>{note}</p>
                  </Button>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-6 gap-4">
            {noteTable.map((row) => (
              <div className="grid gap-4" key={row.join("-")}>
                <Button variant="outline">
                  <p>Play</p>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
