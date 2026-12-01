import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "coordonnees" ADD COLUMN "instagram" varchar;
  ALTER TABLE "coordonnees" ADD COLUMN "facebook" varchar;
  ALTER TABLE "_coordonnees_v" ADD COLUMN "version_instagram" varchar;
  ALTER TABLE "_coordonnees_v" ADD COLUMN "version_facebook" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "coordonnees" DROP COLUMN "instagram";
  ALTER TABLE "coordonnees" DROP COLUMN "facebook";
  ALTER TABLE "_coordonnees_v" DROP COLUMN "version_instagram";
  ALTER TABLE "_coordonnees_v" DROP COLUMN "version_facebook";`)
}
