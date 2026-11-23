import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_messages_motif" ADD VALUE 'destination';
    ALTER TABLE "messages" ADD COLUMN "destination" varchar;
    CREATE INDEX "messages_destination_idx" ON "messages" USING btree ("destination");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "messages" ALTER COLUMN "motif" SET DATA TYPE text;
    UPDATE "messages"
      SET "motif" = 'information', "message" = concat_ws(chr(10), "message", 'Destination : ' || "destination")
      WHERE "motif" = 'destination';
    DROP TYPE "public"."enum_messages_motif";
    CREATE TYPE "public"."enum_messages_motif" AS ENUM('information', 'stage', 'sur-mesure', 'autre');
    ALTER TABLE "messages" ALTER COLUMN "motif" SET DATA TYPE "public"."enum_messages_motif" USING "motif"::"public"."enum_messages_motif";
    DROP INDEX "messages_destination_idx";
    ALTER TABLE "messages" DROP COLUMN "destination";
  `)
}
