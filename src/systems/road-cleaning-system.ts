import {
  System,
  SystemType,
  type World,
  type Query,
  type Scene,
} from "excalibur";
import { RoadPositionComponent } from "#/components/road-position-component";
import {
  CameraPositionComponent,
  getCameraPositionComponent,
} from "#/components/singletons/camera-position-component";
import {
  RoadTurnComponent,
  getRoadTurnComponent,
} from "#/components/singletons/road-turn-component";
import { WithGameStateFilter } from "#/systems/util";
import { TILE_SIZE } from "#/core/road-position";

/**
 * 统一的道路实体回收系统。
 *
 * 每帧查询所有带 RoadPosition 的实体，将摄像机后方（roadDist + TILE_SIZE < camZ）的实体清理掉；
 * 转弯点列表（RoadTurnComponent）用同一条件清理。
 */
export class RoadCleaningSystem extends WithGameStateFilter(System) {
  override systemType = SystemType.Update;

  private roadPosQuery!: Query<typeof RoadPositionComponent>;
  private camQuery!: Query<typeof CameraPositionComponent>;
  private turnQuery!: Query<typeof RoadTurnComponent>;

  protected override onGameStateFilterInitialize(
    world: World,
    _scene: Scene,
  ): void {
    this.roadPosQuery = world.query([RoadPositionComponent]);
    this.camQuery = world.query([CameraPositionComponent]);
    this.turnQuery = world.query([RoadTurnComponent]);
  }

  override gameStatusHandlers = {
    gaming: (_elapsedMs: number): void => {
      const camZ = getCameraPositionComponent(this.camQuery).roadDist;

      for (const entity of this.roadPosQuery.entities) {
        if (!entity.isActive) continue;
        const pos = entity.get(RoadPositionComponent);
        if (pos.roadDist + TILE_SIZE < camZ) {
          entity.kill();
        }
      }

      getRoadTurnComponent(this.turnQuery).removePassedTurns(camZ);
    },
  };
}
