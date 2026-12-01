import * as migration_20261122_192010_initial from './20261122_192010_initial';
import * as migration_20261123_113156_back_office_editorial from './20261123_113156_back_office_editorial';
import * as migration_20261123_134055_destination_interest from './20261123_134055_destination_interest';
import * as migration_20261130_094450_stage_availability from './20261130_094450_stage_availability';
import * as migration_20261201_173018_reseaux_sociaux from './20261201_173018_reseaux_sociaux';

export const migrations = [
  {
    up: migration_20261122_192010_initial.up,
    down: migration_20261122_192010_initial.down,
    name: '20261122_192010_initial',
  },
  {
    up: migration_20261123_113156_back_office_editorial.up,
    down: migration_20261123_113156_back_office_editorial.down,
    name: '20261123_113156_back_office_editorial',
  },
  {
    up: migration_20261123_134055_destination_interest.up,
    down: migration_20261123_134055_destination_interest.down,
    name: '20261123_134055_destination_interest',
  },
  {
    up: migration_20261130_094450_stage_availability.up,
    down: migration_20261130_094450_stage_availability.down,
    name: '20261130_094450_stage_availability',
  },
  {
    up: migration_20261201_173018_reseaux_sociaux.up,
    down: migration_20261201_173018_reseaux_sociaux.down,
    name: '20261201_173018_reseaux_sociaux'
  },
];
