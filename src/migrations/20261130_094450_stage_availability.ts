import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "stages" ADD COLUMN "capacity" numeric;
  ALTER TABLE "stages" ADD COLUMN "confirmed_places" numeric;
  ALTER TABLE "_stages_v" ADD COLUMN "version_capacity" numeric;
  ALTER TABLE "_stages_v" ADD COLUMN "version_confirmed_places" numeric;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "stages" DROP COLUMN "capacity";
  ALTER TABLE "stages" DROP COLUMN "confirmed_places";
  ALTER TABLE "_stages_v" DROP COLUMN "version_capacity";
  ALTER TABLE "_stages_v" DROP COLUMN "version_confirmed_places";`)
}
