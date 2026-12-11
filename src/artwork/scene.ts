import { g, svgDocument } from './svg.ts';
import { drawFridgeBack, drawFridgeFront, fridgeDefs } from './fridge.ts';
import {
  drawButterWitness,
  drawDoorWitnesses,
  drawEggAudience,
  drawFlashlightBeam,
  drawFrontPicklePlayer,
  drawMilkGuard,
  drawPickleJar,
  drawRearPicklePlayers,
} from './actors.ts';
import { drawPokerCommotion, drawPokerTable } from './poker.ts';

export function buildSceneSvg(): string {
  const centralRaid = g(
    { transform: 'translate(512 620) scale(1.055) translate(-512 -620)' },
    [
      drawPickleJar(),
      drawRearPicklePlayers(),
      drawPokerTable(),
      drawPokerCommotion(),
      drawFrontPicklePlayer(),
      drawFlashlightBeam(),
      drawMilkGuard(),
    ].join('\n'),
  );
  const content = [
    drawFridgeBack(),
    drawEggAudience(),
    drawButterWitness(),
    centralRaid,
    drawDoorWitnesses(),
    drawFridgeFront(),
  ].join('\n');
  return svgDocument(1024, 1024, fridgeDefs(), content);
}
