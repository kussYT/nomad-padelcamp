import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_stages_currency" AS ENUM('EUR');
  CREATE TYPE "public"."enum_stages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__stages_v_version_currency" AS ENUM('EUR');
  CREATE TYPE "public"."enum__stages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_destinations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__destinations_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_equipe_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__equipe_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_messages_motif" AS ENUM('information', 'stage', 'sur-mesure', 'autre');
  CREATE TYPE "public"."enum_messages_notification_statut" AS ENUM('en_attente', 'envoye', 'echec');
  CREATE TYPE "public"."enum_inscriptions_statut" AS ENUM('inscrit', 'desinscrit');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_site_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_coordonnees_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__coordonnees_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "stages_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"details" varchar
  );
  
  CREATE TABLE "stages_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "stages_not_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "stages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"destination" varchar,
  	"country" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"summary" varchar,
  	"description" varchar,
  	"price" numeric,
  	"currency" "enum_stages_currency" DEFAULT 'EUR',
  	"price_note" varchar,
  	"hero_image_id" integer,
  	"featured" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_stages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "stages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "_stages_v_version_program" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"details" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stages_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stages_v_version_not_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_destination" varchar,
  	"version_country" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_summary" varchar,
  	"version_description" varchar,
  	"version_price" numeric,
  	"version_currency" "enum__stages_v_version_currency" DEFAULT 'EUR',
  	"version_price_note" varchar,
  	"version_hero_image_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__stages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_stages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "destinations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nom" varchar,
  	"pays" varchar,
  	"accroche" varchar,
  	"image_id" integer,
  	"ordre" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_destinations_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_destinations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_nom" varchar,
  	"version_pays" varchar,
  	"version_accroche" varchar,
  	"version_image_id" integer,
  	"version_ordre" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__destinations_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "equipe" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nom" varchar,
  	"role" varchar,
  	"biographie" varchar,
  	"photo_id" integer,
  	"ordre" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_equipe_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_equipe_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_nom" varchar,
  	"version_role" varchar,
  	"version_biographie" varchar,
  	"version_photo_id" integer,
  	"version_ordre" numeric DEFAULT 0,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__equipe_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nom" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"motif" "enum_messages_motif" NOT NULL,
  	"message" varchar NOT NULL,
  	"opt_in_mailing" boolean DEFAULT false,
  	"notification_statut" "enum_messages_notification_statut" DEFAULT 'en_attente',
  	"notification_erreur" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "inscriptions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"statut" "enum_inscriptions_statut" DEFAULT 'inscrit' NOT NULL,
  	"date_consentement" timestamp(3) with time zone NOT NULL,
  	"source" varchar,
  	"date_desinscription" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"stages_id" integer,
  	"destinations_id" integer,
  	"equipe_id" integer,
  	"messages_id" integer,
  	"inscriptions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_accueil_piliers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "site_concept_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"accueil_surtitre" varchar DEFAULT 'Nomad Padel Camp',
  	"accueil_titre" varchar DEFAULT 'Soleil, Padel & Aventure',
  	"accueil_accent" varchar DEFAULT '& Aventure',
  	"accueil_chapo" varchar DEFAULT 'Des évasions padel sous les palmiers.',
  	"accueil_libelle_cta" varchar DEFAULT 'Découvrir nos stages',
  	"accueil_presentation_titre" varchar DEFAULT '',
  	"accueil_presentation_texte" varchar DEFAULT '',
  	"concept_titre" varchar DEFAULT 'Du padel, du soleil et l’envie de partir.',
  	"concept_chapo" varchar DEFAULT 'Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.',
  	"concept_equipe_titre" varchar DEFAULT 'L’équipe Nomad',
  	"concept_equipe_vide" varchar DEFAULT 'Présentation à venir',
  	"stages_titre" varchar DEFAULT 'Les prochains stages arrivent bientôt.',
  	"stages_chapo" varchar DEFAULT 'Les destinations, dates, prestations et tarifs seront affichés ici dès leur validation par Nomad Padel Camp.',
  	"stages_note_depart" varchar DEFAULT 'Premiers départs à partir de septembre 2027.',
  	"stages_sur_mesure_titre" varchar DEFAULT 'Stages sur mesure',
  	"stages_sur_mesure_texte" varchar DEFAULT 'Un projet de séjour en groupe ? Parlons de vos envies.',
  	"stages_sur_mesure_cta" varchar DEFAULT 'Parler de mon projet',
  	"contact_titre" varchar DEFAULT 'Parlons de votre prochain séjour.',
  	"contact_chapo" varchar DEFAULT 'Le formulaire sera activé lorsque l’adresse professionnelle et le traitement des messages auront été validés.',
  	"pied_mention" varchar DEFAULT 'Site en préparation — informations à valider avec le client.',
  	"_status" "enum_site_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_v_version_accueil_piliers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_concept_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_accueil_surtitre" varchar DEFAULT 'Nomad Padel Camp',
  	"version_accueil_titre" varchar DEFAULT 'Soleil, Padel & Aventure',
  	"version_accueil_accent" varchar DEFAULT '& Aventure',
  	"version_accueil_chapo" varchar DEFAULT 'Des évasions padel sous les palmiers.',
  	"version_accueil_libelle_cta" varchar DEFAULT 'Découvrir nos stages',
  	"version_accueil_presentation_titre" varchar DEFAULT '',
  	"version_accueil_presentation_texte" varchar DEFAULT '',
  	"version_concept_titre" varchar DEFAULT 'Du padel, du soleil et l’envie de partir.',
  	"version_concept_chapo" varchar DEFAULT 'Nomad Padel Camp réunit le plaisir de jouer, la découverte d’une destination et les bons moments partagés en groupe.',
  	"version_concept_equipe_titre" varchar DEFAULT 'L’équipe Nomad',
  	"version_concept_equipe_vide" varchar DEFAULT 'Présentation à venir',
  	"version_stages_titre" varchar DEFAULT 'Les prochains stages arrivent bientôt.',
  	"version_stages_chapo" varchar DEFAULT 'Les destinations, dates, prestations et tarifs seront affichés ici dès leur validation par Nomad Padel Camp.',
  	"version_stages_note_depart" varchar DEFAULT 'Premiers départs à partir de septembre 2027.',
  	"version_stages_sur_mesure_titre" varchar DEFAULT 'Stages sur mesure',
  	"version_stages_sur_mesure_texte" varchar DEFAULT 'Un projet de séjour en groupe ? Parlons de vos envies.',
  	"version_stages_sur_mesure_cta" varchar DEFAULT 'Parler de mon projet',
  	"version_contact_titre" varchar DEFAULT 'Parlons de votre prochain séjour.',
  	"version_contact_chapo" varchar DEFAULT 'Le formulaire sera activé lorsque l’adresse professionnelle et le traitement des messages auront été validés.',
  	"version_pied_mention" varchar DEFAULT 'Site en préparation — informations à valider avec le client.',
  	"version__status" "enum__site_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "coordonnees" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email_public" varchar,
  	"whatsapp" varchar,
  	"telephone" varchar,
  	"telephone_publie" boolean DEFAULT false,
  	"_status" "enum_coordonnees_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_coordonnees_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_email_public" varchar,
  	"version_whatsapp" varchar,
  	"version_telephone" varchar,
  	"version_telephone_publie" boolean DEFAULT false,
  	"version__status" "enum__coordonnees_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stages_program" ADD CONSTRAINT "stages_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stages_included" ADD CONSTRAINT "stages_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stages_not_included" ADD CONSTRAINT "stages_not_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stages" ADD CONSTRAINT "stages_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stages_rels" ADD CONSTRAINT "stages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stages_rels" ADD CONSTRAINT "stages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stages_v_version_program" ADD CONSTRAINT "_stages_v_version_program_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stages_v_version_included" ADD CONSTRAINT "_stages_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stages_v_version_not_included" ADD CONSTRAINT "_stages_v_version_not_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stages_v" ADD CONSTRAINT "_stages_v_parent_id_stages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."stages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stages_v" ADD CONSTRAINT "_stages_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stages_v_rels" ADD CONSTRAINT "_stages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_stages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stages_v_rels" ADD CONSTRAINT "_stages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destinations" ADD CONSTRAINT "destinations_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destinations_v" ADD CONSTRAINT "_destinations_v_parent_id_destinations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."destinations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destinations_v" ADD CONSTRAINT "_destinations_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "equipe" ADD CONSTRAINT "equipe_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_equipe_v" ADD CONSTRAINT "_equipe_v_parent_id_equipe_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."equipe"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_equipe_v" ADD CONSTRAINT "_equipe_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_stages_fk" FOREIGN KEY ("stages_id") REFERENCES "public"."stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_equipe_fk" FOREIGN KEY ("equipe_id") REFERENCES "public"."equipe"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_messages_fk" FOREIGN KEY ("messages_id") REFERENCES "public"."messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inscriptions_fk" FOREIGN KEY ("inscriptions_id") REFERENCES "public"."inscriptions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_accueil_piliers" ADD CONSTRAINT "site_accueil_piliers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_concept_sections" ADD CONSTRAINT "site_concept_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_accueil_piliers" ADD CONSTRAINT "_site_v_version_accueil_piliers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_concept_sections" ADD CONSTRAINT "_site_v_version_concept_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "stages_program_order_idx" ON "stages_program" USING btree ("_order");
  CREATE INDEX "stages_program_parent_id_idx" ON "stages_program" USING btree ("_parent_id");
  CREATE INDEX "stages_included_order_idx" ON "stages_included" USING btree ("_order");
  CREATE INDEX "stages_included_parent_id_idx" ON "stages_included" USING btree ("_parent_id");
  CREATE INDEX "stages_not_included_order_idx" ON "stages_not_included" USING btree ("_order");
  CREATE INDEX "stages_not_included_parent_id_idx" ON "stages_not_included" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "stages_slug_idx" ON "stages" USING btree ("slug");
  CREATE INDEX "stages_hero_image_idx" ON "stages" USING btree ("hero_image_id");
  CREATE INDEX "stages_updated_at_idx" ON "stages" USING btree ("updated_at");
  CREATE INDEX "stages_created_at_idx" ON "stages" USING btree ("created_at");
  CREATE INDEX "stages__status_idx" ON "stages" USING btree ("_status");
  CREATE INDEX "stages_rels_order_idx" ON "stages_rels" USING btree ("order");
  CREATE INDEX "stages_rels_parent_idx" ON "stages_rels" USING btree ("parent_id");
  CREATE INDEX "stages_rels_path_idx" ON "stages_rels" USING btree ("path");
  CREATE INDEX "stages_rels_media_id_idx" ON "stages_rels" USING btree ("media_id");
  CREATE INDEX "_stages_v_version_program_order_idx" ON "_stages_v_version_program" USING btree ("_order");
  CREATE INDEX "_stages_v_version_program_parent_id_idx" ON "_stages_v_version_program" USING btree ("_parent_id");
  CREATE INDEX "_stages_v_version_included_order_idx" ON "_stages_v_version_included" USING btree ("_order");
  CREATE INDEX "_stages_v_version_included_parent_id_idx" ON "_stages_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_stages_v_version_not_included_order_idx" ON "_stages_v_version_not_included" USING btree ("_order");
  CREATE INDEX "_stages_v_version_not_included_parent_id_idx" ON "_stages_v_version_not_included" USING btree ("_parent_id");
  CREATE INDEX "_stages_v_parent_idx" ON "_stages_v" USING btree ("parent_id");
  CREATE INDEX "_stages_v_version_version_slug_idx" ON "_stages_v" USING btree ("version_slug");
  CREATE INDEX "_stages_v_version_version_hero_image_idx" ON "_stages_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_stages_v_version_version_updated_at_idx" ON "_stages_v" USING btree ("version_updated_at");
  CREATE INDEX "_stages_v_version_version_created_at_idx" ON "_stages_v" USING btree ("version_created_at");
  CREATE INDEX "_stages_v_version_version__status_idx" ON "_stages_v" USING btree ("version__status");
  CREATE INDEX "_stages_v_created_at_idx" ON "_stages_v" USING btree ("created_at");
  CREATE INDEX "_stages_v_updated_at_idx" ON "_stages_v" USING btree ("updated_at");
  CREATE INDEX "_stages_v_latest_idx" ON "_stages_v" USING btree ("latest");
  CREATE INDEX "_stages_v_rels_order_idx" ON "_stages_v_rels" USING btree ("order");
  CREATE INDEX "_stages_v_rels_parent_idx" ON "_stages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_stages_v_rels_path_idx" ON "_stages_v_rels" USING btree ("path");
  CREATE INDEX "_stages_v_rels_media_id_idx" ON "_stages_v_rels" USING btree ("media_id");
  CREATE INDEX "destinations_image_idx" ON "destinations" USING btree ("image_id");
  CREATE INDEX "destinations_ordre_idx" ON "destinations" USING btree ("ordre");
  CREATE INDEX "destinations_updated_at_idx" ON "destinations" USING btree ("updated_at");
  CREATE INDEX "destinations_created_at_idx" ON "destinations" USING btree ("created_at");
  CREATE INDEX "destinations__status_idx" ON "destinations" USING btree ("_status");
  CREATE INDEX "_destinations_v_parent_idx" ON "_destinations_v" USING btree ("parent_id");
  CREATE INDEX "_destinations_v_version_version_image_idx" ON "_destinations_v" USING btree ("version_image_id");
  CREATE INDEX "_destinations_v_version_version_ordre_idx" ON "_destinations_v" USING btree ("version_ordre");
  CREATE INDEX "_destinations_v_version_version_updated_at_idx" ON "_destinations_v" USING btree ("version_updated_at");
  CREATE INDEX "_destinations_v_version_version_created_at_idx" ON "_destinations_v" USING btree ("version_created_at");
  CREATE INDEX "_destinations_v_version_version__status_idx" ON "_destinations_v" USING btree ("version__status");
  CREATE INDEX "_destinations_v_created_at_idx" ON "_destinations_v" USING btree ("created_at");
  CREATE INDEX "_destinations_v_updated_at_idx" ON "_destinations_v" USING btree ("updated_at");
  CREATE INDEX "_destinations_v_latest_idx" ON "_destinations_v" USING btree ("latest");
  CREATE INDEX "equipe_photo_idx" ON "equipe" USING btree ("photo_id");
  CREATE INDEX "equipe_ordre_idx" ON "equipe" USING btree ("ordre");
  CREATE INDEX "equipe_updated_at_idx" ON "equipe" USING btree ("updated_at");
  CREATE INDEX "equipe_created_at_idx" ON "equipe" USING btree ("created_at");
  CREATE INDEX "equipe__status_idx" ON "equipe" USING btree ("_status");
  CREATE INDEX "_equipe_v_parent_idx" ON "_equipe_v" USING btree ("parent_id");
  CREATE INDEX "_equipe_v_version_version_photo_idx" ON "_equipe_v" USING btree ("version_photo_id");
  CREATE INDEX "_equipe_v_version_version_ordre_idx" ON "_equipe_v" USING btree ("version_ordre");
  CREATE INDEX "_equipe_v_version_version_updated_at_idx" ON "_equipe_v" USING btree ("version_updated_at");
  CREATE INDEX "_equipe_v_version_version_created_at_idx" ON "_equipe_v" USING btree ("version_created_at");
  CREATE INDEX "_equipe_v_version_version__status_idx" ON "_equipe_v" USING btree ("version__status");
  CREATE INDEX "_equipe_v_created_at_idx" ON "_equipe_v" USING btree ("created_at");
  CREATE INDEX "_equipe_v_updated_at_idx" ON "_equipe_v" USING btree ("updated_at");
  CREATE INDEX "_equipe_v_latest_idx" ON "_equipe_v" USING btree ("latest");
  CREATE INDEX "messages_updated_at_idx" ON "messages" USING btree ("updated_at");
  CREATE INDEX "messages_created_at_idx" ON "messages" USING btree ("created_at");
  CREATE UNIQUE INDEX "inscriptions_email_idx" ON "inscriptions" USING btree ("email");
  CREATE INDEX "inscriptions_updated_at_idx" ON "inscriptions" USING btree ("updated_at");
  CREATE INDEX "inscriptions_created_at_idx" ON "inscriptions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_stages_id_idx" ON "payload_locked_documents_rels" USING btree ("stages_id");
  CREATE INDEX "payload_locked_documents_rels_destinations_id_idx" ON "payload_locked_documents_rels" USING btree ("destinations_id");
  CREATE INDEX "payload_locked_documents_rels_equipe_id_idx" ON "payload_locked_documents_rels" USING btree ("equipe_id");
  CREATE INDEX "payload_locked_documents_rels_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("messages_id");
  CREATE INDEX "payload_locked_documents_rels_inscriptions_id_idx" ON "payload_locked_documents_rels" USING btree ("inscriptions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_accueil_piliers_order_idx" ON "site_accueil_piliers" USING btree ("_order");
  CREATE INDEX "site_accueil_piliers_parent_id_idx" ON "site_accueil_piliers" USING btree ("_parent_id");
  CREATE INDEX "site_concept_sections_order_idx" ON "site_concept_sections" USING btree ("_order");
  CREATE INDEX "site_concept_sections_parent_id_idx" ON "site_concept_sections" USING btree ("_parent_id");
  CREATE INDEX "site__status_idx" ON "site" USING btree ("_status");
  CREATE INDEX "_site_v_version_accueil_piliers_order_idx" ON "_site_v_version_accueil_piliers" USING btree ("_order");
  CREATE INDEX "_site_v_version_accueil_piliers_parent_id_idx" ON "_site_v_version_accueil_piliers" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_concept_sections_order_idx" ON "_site_v_version_concept_sections" USING btree ("_order");
  CREATE INDEX "_site_v_version_concept_sections_parent_id_idx" ON "_site_v_version_concept_sections" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version__status_idx" ON "_site_v" USING btree ("version__status");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE INDEX "_site_v_latest_idx" ON "_site_v" USING btree ("latest");
  CREATE INDEX "coordonnees__status_idx" ON "coordonnees" USING btree ("_status");
  CREATE INDEX "_coordonnees_v_version_version__status_idx" ON "_coordonnees_v" USING btree ("version__status");
  CREATE INDEX "_coordonnees_v_created_at_idx" ON "_coordonnees_v" USING btree ("created_at");
  CREATE INDEX "_coordonnees_v_updated_at_idx" ON "_coordonnees_v" USING btree ("updated_at");
  CREATE INDEX "_coordonnees_v_latest_idx" ON "_coordonnees_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "stages_program" CASCADE;
  DROP TABLE "stages_included" CASCADE;
  DROP TABLE "stages_not_included" CASCADE;
  DROP TABLE "stages" CASCADE;
  DROP TABLE "stages_rels" CASCADE;
  DROP TABLE "_stages_v_version_program" CASCADE;
  DROP TABLE "_stages_v_version_included" CASCADE;
  DROP TABLE "_stages_v_version_not_included" CASCADE;
  DROP TABLE "_stages_v" CASCADE;
  DROP TABLE "_stages_v_rels" CASCADE;
  DROP TABLE "destinations" CASCADE;
  DROP TABLE "_destinations_v" CASCADE;
  DROP TABLE "equipe" CASCADE;
  DROP TABLE "_equipe_v" CASCADE;
  DROP TABLE "messages" CASCADE;
  DROP TABLE "inscriptions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_accueil_piliers" CASCADE;
  DROP TABLE "site_concept_sections" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "_site_v_version_accueil_piliers" CASCADE;
  DROP TABLE "_site_v_version_concept_sections" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  DROP TABLE "coordonnees" CASCADE;
  DROP TABLE "_coordonnees_v" CASCADE;
  DROP TYPE "public"."enum_stages_currency";
  DROP TYPE "public"."enum_stages_status";
  DROP TYPE "public"."enum__stages_v_version_currency";
  DROP TYPE "public"."enum__stages_v_version_status";
  DROP TYPE "public"."enum_destinations_status";
  DROP TYPE "public"."enum__destinations_v_version_status";
  DROP TYPE "public"."enum_equipe_status";
  DROP TYPE "public"."enum__equipe_v_version_status";
  DROP TYPE "public"."enum_messages_motif";
  DROP TYPE "public"."enum_messages_notification_statut";
  DROP TYPE "public"."enum_inscriptions_statut";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_site_status";
  DROP TYPE "public"."enum__site_v_version_status";
  DROP TYPE "public"."enum_coordonnees_status";
  DROP TYPE "public"."enum__coordonnees_v_version_status";`)
}
