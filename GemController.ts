import * as hz from 'horizon/core';
import {collectGem, moveGemToCourse} from 'GameManager';


class GemController extends hz.Component<typeof GemController> {
  static propsDefinition = {
    coursePositionRef: {type: hz.PropTypes.Entity},
};

  private hiddenLocation = new hz.Vec3(0, -100, 0);

  start() {
    this.entity.position.set(this.hiddenLocation);

    this.connectLocalEvent(
      this.entity,
      moveGemToCourse,
      () => {
        this.onMoveGemToCourseEvent();
      }
    );

    this.connectCodeBlockEvent(
      this.entity,
      hz.CodeBlockEvents.OnPlayerCollision,
      (collidedWith: hz.Player) => {
          this.handleCollision();
      },
    );
  }

  private onMoveGemToCourseEvent(): void {
    this.entity.position.set(this.props.coursePositionRef!.position.get());
  }

  private onMoveToHidePosition(): void {
    this.entity.position.set(this.hiddenLocation);
  }
  
  private handleCollision(): void {
    console.log('gem collision');
    this.onMoveToHidePosition()
    this.sendLocalBroadcastEvent(collectGem, {gem: this.entity});
  }


}
hz.Component.register(GemController);