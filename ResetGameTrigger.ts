import * as hz from 'horizon/core';
import {setGameState, GameState} from 'GameManager';

class ResetGameTrigger extends hz.Component<typeof ResetGameTrigger> {
  static propsDefinition = {};

  start() {
    this.connectCodeBlockEvent(
          this.entity,
          hz.CodeBlockEvents.OnPlayerEnterTrigger,
          (enteredBy: hz.Player) => {
            this.handleOnPlayerEnter();
          }
        );

  }
  private handleOnPlayerEnter(): void {
    console.log('reset game');
    this.sendLocalBroadcastEvent(setGameState, {state: GameState.Ready});
  }
}
hz.Component.register(ResetGameTrigger);