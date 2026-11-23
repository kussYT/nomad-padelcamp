import * as migration_20261122_192010_initial from './20261122_192010_initial';
import * as migration_20261123_113156_back_office_editorial from './20261123_113156_back_office_editorial';
import * as migration_20261123_134055_destination_interest from './20261123_134055_destination_interest';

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
];
