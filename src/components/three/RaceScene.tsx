"use client";

import { DemoCanvas } from "./DemoCanvas";
import { RaceTrack, type RaceTrackProps } from "./RaceTrack";

export default function RaceScene({ onReady, ...track }: RaceTrackProps & { onReady: () => void }) {
  return (
    <DemoCanvas playing={track.playing} onReady={onReady}>
      <RaceTrack {...track} />
    </DemoCanvas>
  );
}
