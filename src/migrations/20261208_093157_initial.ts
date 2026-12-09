import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_applications_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__applications_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_about_members_group" AS ENUM('management', 'advisors');
  CREATE TYPE "public"."enum_about_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_v_version_members_group" AS ENUM('management', 'advisors');
  CREATE TYPE "public"."enum__about_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_v_version_status" AS ENUM('draft', 'published');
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
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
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
  	"media_id" integer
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
  
  CREATE TABLE "site_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "site_overview_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_company_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "site_demo_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"headline" varchar,
  	"description" varchar,
  	"contact_label" varchar,
  	"logo_id" integer,
  	"logo_light_id" integer,
  	"footer_tagline" varchar,
  	"footer_logo_id" integer,
  	"footer_logo_desktop_id" integer,
  	"footer_legal" varchar,
  	"overview_heading" varchar,
  	"company_heading" varchar,
  	"social_heading" varchar,
  	"demo_email_label" varchar,
  	"demo_email_placeholder" varchar,
  	"demo_button_label" varchar,
  	"construction_title" varchar,
  	"construction_line1" varchar,
  	"construction_line2" varchar,
  	"construction_return_label" varchar,
  	"construction_image_id" integer,
  	"construction_desktop_image_id" integer,
  	"_status" "enum_site_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_overview_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_company_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_demo_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar,
  	"version_headline" varchar,
  	"version_description" varchar,
  	"version_contact_label" varchar,
  	"version_logo_id" integer,
  	"version_logo_light_id" integer,
  	"version_footer_tagline" varchar,
  	"version_footer_logo_id" integer,
  	"version_footer_logo_desktop_id" integer,
  	"version_footer_legal" varchar,
  	"version_overview_heading" varchar,
  	"version_company_heading" varchar,
  	"version_social_heading" varchar,
  	"version_demo_email_label" varchar,
  	"version_demo_email_placeholder" varchar,
  	"version_demo_button_label" varchar,
  	"version_construction_title" varchar,
  	"version_construction_line1" varchar,
  	"version_construction_line2" varchar,
  	"version_construction_return_label" varchar,
  	"version_construction_image_id" integer,
  	"version_construction_desktop_image_id" integer,
  	"version__status" "enum__site_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "home_about_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"heading_image_id" integer,
  	"extended_image_id" integer
  );
  
  CREATE TABLE "home_product_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"desktop_title" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "home_customer_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"detail" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_headline" varchar,
  	"hero_line1" varchar,
  	"hero_line2" varchar,
  	"hero_cta" varchar,
  	"hero_image_id" integer,
  	"hero_desktop_image_id" integer,
  	"about_eyebrow" varchar,
  	"about_title" varchar,
  	"about_body" varchar,
  	"product_eyebrow" varchar,
  	"product_title" varchar,
  	"product_body" varchar,
  	"product_desktop_body" varchar,
  	"customers_eyebrow" varchar,
  	"customers_title" varchar,
  	"customers_body" varchar,
  	"customers_desktop_body" varchar,
  	"contact_eyebrow" varchar,
  	"contact_title" varchar,
  	"contact_image_id" integer,
  	"contact_desktop_image_id" integer,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_home_v_version_about_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"heading_image_id" integer,
  	"extended_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_product_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"desktop_title" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_customer_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"detail" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_headline" varchar,
  	"version_hero_line1" varchar,
  	"version_hero_line2" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_desktop_image_id" integer,
  	"version_about_eyebrow" varchar,
  	"version_about_title" varchar,
  	"version_about_body" varchar,
  	"version_product_eyebrow" varchar,
  	"version_product_title" varchar,
  	"version_product_body" varchar,
  	"version_product_desktop_body" varchar,
  	"version_customers_eyebrow" varchar,
  	"version_customers_title" varchar,
  	"version_customers_body" varchar,
  	"version_customers_desktop_body" varchar,
  	"version_contact_eyebrow" varchar,
  	"version_contact_title" varchar,
  	"version_contact_image_id" integer,
  	"version_contact_desktop_image_id" integer,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "products_software_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "products_hardware_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"description" varchar,
  	"desktop_title" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar,
  	"hero_body" varchar,
  	"hero_cta" varchar,
  	"hero_image_id" integer,
  	"hero_desktop_image_id" integer,
  	"software_eyebrow" varchar,
  	"software_title" varchar,
  	"software_body" varchar,
  	"software_desktop_title" varchar,
  	"hardware_eyebrow" varchar,
  	"hardware_title" varchar,
  	"hardware_body" varchar,
  	"contact_title_line1" varchar,
  	"contact_title_line2" varchar,
  	"contact_body" varchar,
  	"contact_image_id" integer,
  	"contact_desktop_image_id" integer,
  	"_status" "enum_products_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_products_v_version_software_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_hardware_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"description" varchar,
  	"desktop_title" varchar,
  	"desktop_description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar,
  	"version_hero_title" varchar,
  	"version_hero_body" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_desktop_image_id" integer,
  	"version_software_eyebrow" varchar,
  	"version_software_title" varchar,
  	"version_software_body" varchar,
  	"version_software_desktop_title" varchar,
  	"version_hardware_eyebrow" varchar,
  	"version_hardware_title" varchar,
  	"version_hardware_body" varchar,
  	"version_contact_title_line1" varchar,
  	"version_contact_title_line2" varchar,
  	"version_contact_body" varchar,
  	"version_contact_image_id" integer,
  	"version_contact_desktop_image_id" integer,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "applications_ideal_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "applications_response_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"desktop_icon_id" integer
  );
  
  CREATE TABLE "applications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar,
  	"hero_body" varchar,
  	"hero_cta" varchar,
  	"hero_image_id" integer,
  	"hero_desktop_image_id" integer,
  	"ideal_eyebrow" varchar,
  	"ideal_title" varchar,
  	"ideal_body" varchar,
  	"response_eyebrow" varchar,
  	"response_title" varchar,
  	"response_body" varchar,
  	"response_desktop_title" varchar,
  	"response_desktop_body" varchar,
  	"response_image_id" integer,
  	"response_desktop_image_id" integer,
  	"contact_eyebrow" varchar,
  	"contact_title" varchar,
  	"contact_body" varchar,
  	"contact_mark_id" integer,
  	"contact_desktop_mark_id" integer,
  	"_status" "enum_applications_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_applications_v_version_ideal_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_applications_v_version_response_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"desktop_icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_applications_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar,
  	"version_hero_title" varchar,
  	"version_hero_body" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_desktop_image_id" integer,
  	"version_ideal_eyebrow" varchar,
  	"version_ideal_title" varchar,
  	"version_ideal_body" varchar,
  	"version_response_eyebrow" varchar,
  	"version_response_title" varchar,
  	"version_response_body" varchar,
  	"version_response_desktop_title" varchar,
  	"version_response_desktop_body" varchar,
  	"version_response_image_id" integer,
  	"version_response_desktop_image_id" integer,
  	"version_contact_eyebrow" varchar,
  	"version_contact_title" varchar,
  	"version_contact_body" varchar,
  	"version_contact_mark_id" integer,
  	"version_contact_desktop_mark_id" integer,
  	"version__status" "enum__applications_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "about_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"group" "enum_about_members_group",
  	"name" varchar,
  	"role" varchar,
  	"summary" varchar,
  	"bio" varchar,
  	"initials" varchar,
  	"card_image_id" integer,
  	"portrait_id" integer
  );
  
  CREATE TABLE "about_investors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "about_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"desktop_image_id" integer
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_eyebrow" varchar,
  	"hero_title" varchar,
  	"hero_body" varchar,
  	"hero_cta" varchar,
  	"hero_image_id" integer,
  	"hero_desktop_image_id" integer,
  	"team_eyebrow" varchar,
  	"team_title" varchar,
  	"team_body" varchar,
  	"team_management_label" varchar,
  	"team_advisors_label" varchar,
  	"team_details_label" varchar,
  	"team_detail_title" varchar,
  	"team_back_label" varchar,
  	"team_crumb_label" varchar,
  	"partners_eyebrow" varchar,
  	"partners_title" varchar,
  	"partners_body" varchar,
  	"investors_label" varchar,
  	"partners_label" varchar,
  	"_status" "enum_about_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_about_v_version_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"group" "enum__about_v_version_members_group",
  	"name" varchar,
  	"role" varchar,
  	"summary" varchar,
  	"bio" varchar,
  	"initials" varchar,
  	"card_image_id" integer,
  	"portrait_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_investors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_eyebrow" varchar,
  	"version_hero_title" varchar,
  	"version_hero_body" varchar,
  	"version_hero_cta" varchar,
  	"version_hero_image_id" integer,
  	"version_hero_desktop_image_id" integer,
  	"version_team_eyebrow" varchar,
  	"version_team_title" varchar,
  	"version_team_body" varchar,
  	"version_team_management_label" varchar,
  	"version_team_advisors_label" varchar,
  	"version_team_details_label" varchar,
  	"version_team_detail_title" varchar,
  	"version_team_back_label" varchar,
  	"version_team_crumb_label" varchar,
  	"version_partners_eyebrow" varchar,
  	"version_partners_title" varchar,
  	"version_partners_body" varchar,
  	"version_investors_label" varchar,
  	"version_partners_label" varchar,
  	"version__status" "enum__about_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"image_id" integer,
  	"desktop_image_id" integer,
  	"_status" "enum_contact_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_contact_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar,
  	"version_title" varchar,
  	"version_image_id" integer,
  	"version_desktop_image_id" integer,
  	"version__status" "enum__contact_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_nav" ADD CONSTRAINT "site_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_overview_links" ADD CONSTRAINT "site_overview_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_company_links" ADD CONSTRAINT "site_company_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_social_links" ADD CONSTRAINT "site_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_demo_benefits" ADD CONSTRAINT "site_demo_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_logo_light_id_media_id_fk" FOREIGN KEY ("logo_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_footer_logo_id_media_id_fk" FOREIGN KEY ("footer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_footer_logo_desktop_id_media_id_fk" FOREIGN KEY ("footer_logo_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_construction_image_id_media_id_fk" FOREIGN KEY ("construction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_construction_desktop_image_id_media_id_fk" FOREIGN KEY ("construction_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_nav" ADD CONSTRAINT "_site_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_overview_links" ADD CONSTRAINT "_site_v_version_overview_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_company_links" ADD CONSTRAINT "_site_v_version_company_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_social_links" ADD CONSTRAINT "_site_v_version_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_demo_benefits" ADD CONSTRAINT "_site_v_version_demo_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_logo_light_id_media_id_fk" FOREIGN KEY ("version_logo_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_footer_logo_id_media_id_fk" FOREIGN KEY ("version_footer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_footer_logo_desktop_id_media_id_fk" FOREIGN KEY ("version_footer_logo_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_construction_image_id_media_id_fk" FOREIGN KEY ("version_construction_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_construction_desktop_image_id_media_id_fk" FOREIGN KEY ("version_construction_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_about_slides" ADD CONSTRAINT "home_about_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_about_slides" ADD CONSTRAINT "home_about_slides_heading_image_id_media_id_fk" FOREIGN KEY ("heading_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_about_slides" ADD CONSTRAINT "home_about_slides_extended_image_id_media_id_fk" FOREIGN KEY ("extended_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_about_slides" ADD CONSTRAINT "home_about_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_product_slides" ADD CONSTRAINT "home_product_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_product_slides" ADD CONSTRAINT "home_product_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_product_slides" ADD CONSTRAINT "home_product_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_customer_slides" ADD CONSTRAINT "home_customer_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_customer_slides" ADD CONSTRAINT "home_customer_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_customer_slides" ADD CONSTRAINT "home_customer_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_contact_image_id_media_id_fk" FOREIGN KEY ("contact_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_contact_desktop_image_id_media_id_fk" FOREIGN KEY ("contact_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_about_slides" ADD CONSTRAINT "_home_v_version_about_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_about_slides" ADD CONSTRAINT "_home_v_version_about_slides_heading_image_id_media_id_fk" FOREIGN KEY ("heading_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_about_slides" ADD CONSTRAINT "_home_v_version_about_slides_extended_image_id_media_id_fk" FOREIGN KEY ("extended_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_about_slides" ADD CONSTRAINT "_home_v_version_about_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_product_slides" ADD CONSTRAINT "_home_v_version_product_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_product_slides" ADD CONSTRAINT "_home_v_version_product_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_product_slides" ADD CONSTRAINT "_home_v_version_product_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_customer_slides" ADD CONSTRAINT "_home_v_version_customer_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_customer_slides" ADD CONSTRAINT "_home_v_version_customer_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_customer_slides" ADD CONSTRAINT "_home_v_version_customer_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("version_hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_contact_image_id_media_id_fk" FOREIGN KEY ("version_contact_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_contact_desktop_image_id_media_id_fk" FOREIGN KEY ("version_contact_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_software_slides" ADD CONSTRAINT "products_software_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_software_slides" ADD CONSTRAINT "products_software_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_software_slides" ADD CONSTRAINT "products_software_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_hardware_slides" ADD CONSTRAINT "products_hardware_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_hardware_slides" ADD CONSTRAINT "products_hardware_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_hardware_slides" ADD CONSTRAINT "products_hardware_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_contact_image_id_media_id_fk" FOREIGN KEY ("contact_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_contact_desktop_image_id_media_id_fk" FOREIGN KEY ("contact_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_software_slides" ADD CONSTRAINT "_products_v_version_software_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_software_slides" ADD CONSTRAINT "_products_v_version_software_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_software_slides" ADD CONSTRAINT "_products_v_version_software_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_hardware_slides" ADD CONSTRAINT "_products_v_version_hardware_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_hardware_slides" ADD CONSTRAINT "_products_v_version_hardware_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_hardware_slides" ADD CONSTRAINT "_products_v_version_hardware_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("version_hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_contact_image_id_media_id_fk" FOREIGN KEY ("version_contact_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_contact_desktop_image_id_media_id_fk" FOREIGN KEY ("version_contact_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications_ideal_slides" ADD CONSTRAINT "applications_ideal_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications_ideal_slides" ADD CONSTRAINT "applications_ideal_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications_ideal_slides" ADD CONSTRAINT "applications_ideal_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "applications_response_cases" ADD CONSTRAINT "applications_response_cases_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications_response_cases" ADD CONSTRAINT "applications_response_cases_desktop_icon_id_media_id_fk" FOREIGN KEY ("desktop_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications_response_cases" ADD CONSTRAINT "applications_response_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."applications"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_response_image_id_media_id_fk" FOREIGN KEY ("response_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_response_desktop_image_id_media_id_fk" FOREIGN KEY ("response_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_contact_mark_id_media_id_fk" FOREIGN KEY ("contact_mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "applications" ADD CONSTRAINT "applications_contact_desktop_mark_id_media_id_fk" FOREIGN KEY ("contact_desktop_mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v_version_ideal_slides" ADD CONSTRAINT "_applications_v_version_ideal_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v_version_ideal_slides" ADD CONSTRAINT "_applications_v_version_ideal_slides_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v_version_ideal_slides" ADD CONSTRAINT "_applications_v_version_ideal_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_applications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_applications_v_version_response_cases" ADD CONSTRAINT "_applications_v_version_response_cases_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v_version_response_cases" ADD CONSTRAINT "_applications_v_version_response_cases_desktop_icon_id_media_id_fk" FOREIGN KEY ("desktop_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v_version_response_cases" ADD CONSTRAINT "_applications_v_version_response_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_applications_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("version_hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_response_image_id_media_id_fk" FOREIGN KEY ("version_response_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_response_desktop_image_id_media_id_fk" FOREIGN KEY ("version_response_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_contact_mark_id_media_id_fk" FOREIGN KEY ("version_contact_mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_applications_v" ADD CONSTRAINT "_applications_v_version_contact_desktop_mark_id_media_id_fk" FOREIGN KEY ("version_contact_desktop_mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_members" ADD CONSTRAINT "about_members_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_members" ADD CONSTRAINT "about_members_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_members" ADD CONSTRAINT "about_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_investors" ADD CONSTRAINT "about_investors_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_investors" ADD CONSTRAINT "about_investors_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_investors" ADD CONSTRAINT "about_investors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_partners" ADD CONSTRAINT "about_partners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_partners" ADD CONSTRAINT "about_partners_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_partners" ADD CONSTRAINT "about_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_members" ADD CONSTRAINT "_about_v_version_members_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_members" ADD CONSTRAINT "_about_v_version_members_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_members" ADD CONSTRAINT "_about_v_version_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_investors" ADD CONSTRAINT "_about_v_version_investors_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_investors" ADD CONSTRAINT "_about_v_version_investors_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_investors" ADD CONSTRAINT "_about_v_version_investors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_partners" ADD CONSTRAINT "_about_v_version_partners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_partners" ADD CONSTRAINT "_about_v_version_partners_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_partners" ADD CONSTRAINT "_about_v_version_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_hero_desktop_image_id_media_id_fk" FOREIGN KEY ("version_hero_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact" ADD CONSTRAINT "contact_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact" ADD CONSTRAINT "contact_desktop_image_id_media_id_fk" FOREIGN KEY ("desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_v" ADD CONSTRAINT "_contact_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_v" ADD CONSTRAINT "_contact_v_version_desktop_image_id_media_id_fk" FOREIGN KEY ("version_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_nav_order_idx" ON "site_nav" USING btree ("_order");
  CREATE INDEX "site_nav_parent_id_idx" ON "site_nav" USING btree ("_parent_id");
  CREATE INDEX "site_overview_links_order_idx" ON "site_overview_links" USING btree ("_order");
  CREATE INDEX "site_overview_links_parent_id_idx" ON "site_overview_links" USING btree ("_parent_id");
  CREATE INDEX "site_company_links_order_idx" ON "site_company_links" USING btree ("_order");
  CREATE INDEX "site_company_links_parent_id_idx" ON "site_company_links" USING btree ("_parent_id");
  CREATE INDEX "site_social_links_order_idx" ON "site_social_links" USING btree ("_order");
  CREATE INDEX "site_social_links_parent_id_idx" ON "site_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_demo_benefits_order_idx" ON "site_demo_benefits" USING btree ("_order");
  CREATE INDEX "site_demo_benefits_parent_id_idx" ON "site_demo_benefits" USING btree ("_parent_id");
  CREATE INDEX "site_logo_idx" ON "site" USING btree ("logo_id");
  CREATE INDEX "site_logo_light_idx" ON "site" USING btree ("logo_light_id");
  CREATE INDEX "site_footer_logo_idx" ON "site" USING btree ("footer_logo_id");
  CREATE INDEX "site_footer_logo_desktop_idx" ON "site" USING btree ("footer_logo_desktop_id");
  CREATE INDEX "site_construction_image_idx" ON "site" USING btree ("construction_image_id");
  CREATE INDEX "site_construction_desktop_image_idx" ON "site" USING btree ("construction_desktop_image_id");
  CREATE INDEX "site__status_idx" ON "site" USING btree ("_status");
  CREATE INDEX "_site_v_version_nav_order_idx" ON "_site_v_version_nav" USING btree ("_order");
  CREATE INDEX "_site_v_version_nav_parent_id_idx" ON "_site_v_version_nav" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_overview_links_order_idx" ON "_site_v_version_overview_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_overview_links_parent_id_idx" ON "_site_v_version_overview_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_company_links_order_idx" ON "_site_v_version_company_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_company_links_parent_id_idx" ON "_site_v_version_company_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_social_links_order_idx" ON "_site_v_version_social_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_social_links_parent_id_idx" ON "_site_v_version_social_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_demo_benefits_order_idx" ON "_site_v_version_demo_benefits" USING btree ("_order");
  CREATE INDEX "_site_v_version_demo_benefits_parent_id_idx" ON "_site_v_version_demo_benefits" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version_logo_idx" ON "_site_v" USING btree ("version_logo_id");
  CREATE INDEX "_site_v_version_version_logo_light_idx" ON "_site_v" USING btree ("version_logo_light_id");
  CREATE INDEX "_site_v_version_version_footer_logo_idx" ON "_site_v" USING btree ("version_footer_logo_id");
  CREATE INDEX "_site_v_version_version_footer_logo_desktop_idx" ON "_site_v" USING btree ("version_footer_logo_desktop_id");
  CREATE INDEX "_site_v_version_version_construction_image_idx" ON "_site_v" USING btree ("version_construction_image_id");
  CREATE INDEX "_site_v_version_version_construction_desktop_image_idx" ON "_site_v" USING btree ("version_construction_desktop_image_id");
  CREATE INDEX "_site_v_version_version__status_idx" ON "_site_v" USING btree ("version__status");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE INDEX "_site_v_latest_idx" ON "_site_v" USING btree ("latest");
  CREATE INDEX "home_about_slides_order_idx" ON "home_about_slides" USING btree ("_order");
  CREATE INDEX "home_about_slides_parent_id_idx" ON "home_about_slides" USING btree ("_parent_id");
  CREATE INDEX "home_about_slides_image_idx" ON "home_about_slides" USING btree ("image_id");
  CREATE INDEX "home_about_slides_heading_image_idx" ON "home_about_slides" USING btree ("heading_image_id");
  CREATE INDEX "home_about_slides_extended_image_idx" ON "home_about_slides" USING btree ("extended_image_id");
  CREATE INDEX "home_product_slides_order_idx" ON "home_product_slides" USING btree ("_order");
  CREATE INDEX "home_product_slides_parent_id_idx" ON "home_product_slides" USING btree ("_parent_id");
  CREATE INDEX "home_product_slides_image_idx" ON "home_product_slides" USING btree ("image_id");
  CREATE INDEX "home_product_slides_desktop_image_idx" ON "home_product_slides" USING btree ("desktop_image_id");
  CREATE INDEX "home_customer_slides_order_idx" ON "home_customer_slides" USING btree ("_order");
  CREATE INDEX "home_customer_slides_parent_id_idx" ON "home_customer_slides" USING btree ("_parent_id");
  CREATE INDEX "home_customer_slides_image_idx" ON "home_customer_slides" USING btree ("image_id");
  CREATE INDEX "home_customer_slides_desktop_image_idx" ON "home_customer_slides" USING btree ("desktop_image_id");
  CREATE INDEX "home_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "home_hero_desktop_image_idx" ON "home" USING btree ("hero_desktop_image_id");
  CREATE INDEX "home_contact_image_idx" ON "home" USING btree ("contact_image_id");
  CREATE INDEX "home_contact_desktop_image_idx" ON "home" USING btree ("contact_desktop_image_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "_home_v_version_about_slides_order_idx" ON "_home_v_version_about_slides" USING btree ("_order");
  CREATE INDEX "_home_v_version_about_slides_parent_id_idx" ON "_home_v_version_about_slides" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_about_slides_image_idx" ON "_home_v_version_about_slides" USING btree ("image_id");
  CREATE INDEX "_home_v_version_about_slides_heading_image_idx" ON "_home_v_version_about_slides" USING btree ("heading_image_id");
  CREATE INDEX "_home_v_version_about_slides_extended_image_idx" ON "_home_v_version_about_slides" USING btree ("extended_image_id");
  CREATE INDEX "_home_v_version_product_slides_order_idx" ON "_home_v_version_product_slides" USING btree ("_order");
  CREATE INDEX "_home_v_version_product_slides_parent_id_idx" ON "_home_v_version_product_slides" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_product_slides_image_idx" ON "_home_v_version_product_slides" USING btree ("image_id");
  CREATE INDEX "_home_v_version_product_slides_desktop_image_idx" ON "_home_v_version_product_slides" USING btree ("desktop_image_id");
  CREATE INDEX "_home_v_version_customer_slides_order_idx" ON "_home_v_version_customer_slides" USING btree ("_order");
  CREATE INDEX "_home_v_version_customer_slides_parent_id_idx" ON "_home_v_version_customer_slides" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_customer_slides_image_idx" ON "_home_v_version_customer_slides" USING btree ("image_id");
  CREATE INDEX "_home_v_version_customer_slides_desktop_image_idx" ON "_home_v_version_customer_slides" USING btree ("desktop_image_id");
  CREATE INDEX "_home_v_version_version_hero_image_idx" ON "_home_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_home_v_version_version_hero_desktop_image_idx" ON "_home_v" USING btree ("version_hero_desktop_image_id");
  CREATE INDEX "_home_v_version_version_contact_image_idx" ON "_home_v" USING btree ("version_contact_image_id");
  CREATE INDEX "_home_v_version_version_contact_desktop_image_idx" ON "_home_v" USING btree ("version_contact_desktop_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "products_software_slides_order_idx" ON "products_software_slides" USING btree ("_order");
  CREATE INDEX "products_software_slides_parent_id_idx" ON "products_software_slides" USING btree ("_parent_id");
  CREATE INDEX "products_software_slides_image_idx" ON "products_software_slides" USING btree ("image_id");
  CREATE INDEX "products_software_slides_desktop_image_idx" ON "products_software_slides" USING btree ("desktop_image_id");
  CREATE INDEX "products_hardware_slides_order_idx" ON "products_hardware_slides" USING btree ("_order");
  CREATE INDEX "products_hardware_slides_parent_id_idx" ON "products_hardware_slides" USING btree ("_parent_id");
  CREATE INDEX "products_hardware_slides_image_idx" ON "products_hardware_slides" USING btree ("image_id");
  CREATE INDEX "products_hardware_slides_desktop_image_idx" ON "products_hardware_slides" USING btree ("desktop_image_id");
  CREATE INDEX "products_hero_image_idx" ON "products" USING btree ("hero_image_id");
  CREATE INDEX "products_hero_desktop_image_idx" ON "products" USING btree ("hero_desktop_image_id");
  CREATE INDEX "products_contact_image_idx" ON "products" USING btree ("contact_image_id");
  CREATE INDEX "products_contact_desktop_image_idx" ON "products" USING btree ("contact_desktop_image_id");
  CREATE INDEX "products__status_idx" ON "products" USING btree ("_status");
  CREATE INDEX "_products_v_version_software_slides_order_idx" ON "_products_v_version_software_slides" USING btree ("_order");
  CREATE INDEX "_products_v_version_software_slides_parent_id_idx" ON "_products_v_version_software_slides" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_software_slides_image_idx" ON "_products_v_version_software_slides" USING btree ("image_id");
  CREATE INDEX "_products_v_version_software_slides_desktop_image_idx" ON "_products_v_version_software_slides" USING btree ("desktop_image_id");
  CREATE INDEX "_products_v_version_hardware_slides_order_idx" ON "_products_v_version_hardware_slides" USING btree ("_order");
  CREATE INDEX "_products_v_version_hardware_slides_parent_id_idx" ON "_products_v_version_hardware_slides" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_hardware_slides_image_idx" ON "_products_v_version_hardware_slides" USING btree ("image_id");
  CREATE INDEX "_products_v_version_hardware_slides_desktop_image_idx" ON "_products_v_version_hardware_slides" USING btree ("desktop_image_id");
  CREATE INDEX "_products_v_version_version_hero_image_idx" ON "_products_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_products_v_version_version_hero_desktop_image_idx" ON "_products_v" USING btree ("version_hero_desktop_image_id");
  CREATE INDEX "_products_v_version_version_contact_image_idx" ON "_products_v" USING btree ("version_contact_image_id");
  CREATE INDEX "_products_v_version_version_contact_desktop_image_idx" ON "_products_v" USING btree ("version_contact_desktop_image_id");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v" USING btree ("version__status");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "applications_ideal_slides_order_idx" ON "applications_ideal_slides" USING btree ("_order");
  CREATE INDEX "applications_ideal_slides_parent_id_idx" ON "applications_ideal_slides" USING btree ("_parent_id");
  CREATE INDEX "applications_ideal_slides_image_idx" ON "applications_ideal_slides" USING btree ("image_id");
  CREATE INDEX "applications_ideal_slides_desktop_image_idx" ON "applications_ideal_slides" USING btree ("desktop_image_id");
  CREATE INDEX "applications_response_cases_order_idx" ON "applications_response_cases" USING btree ("_order");
  CREATE INDEX "applications_response_cases_parent_id_idx" ON "applications_response_cases" USING btree ("_parent_id");
  CREATE INDEX "applications_response_cases_icon_idx" ON "applications_response_cases" USING btree ("icon_id");
  CREATE INDEX "applications_response_cases_desktop_icon_idx" ON "applications_response_cases" USING btree ("desktop_icon_id");
  CREATE INDEX "applications_hero_image_idx" ON "applications" USING btree ("hero_image_id");
  CREATE INDEX "applications_hero_desktop_image_idx" ON "applications" USING btree ("hero_desktop_image_id");
  CREATE INDEX "applications_response_image_idx" ON "applications" USING btree ("response_image_id");
  CREATE INDEX "applications_response_desktop_image_idx" ON "applications" USING btree ("response_desktop_image_id");
  CREATE INDEX "applications_contact_mark_idx" ON "applications" USING btree ("contact_mark_id");
  CREATE INDEX "applications_contact_desktop_mark_idx" ON "applications" USING btree ("contact_desktop_mark_id");
  CREATE INDEX "applications__status_idx" ON "applications" USING btree ("_status");
  CREATE INDEX "_applications_v_version_ideal_slides_order_idx" ON "_applications_v_version_ideal_slides" USING btree ("_order");
  CREATE INDEX "_applications_v_version_ideal_slides_parent_id_idx" ON "_applications_v_version_ideal_slides" USING btree ("_parent_id");
  CREATE INDEX "_applications_v_version_ideal_slides_image_idx" ON "_applications_v_version_ideal_slides" USING btree ("image_id");
  CREATE INDEX "_applications_v_version_ideal_slides_desktop_image_idx" ON "_applications_v_version_ideal_slides" USING btree ("desktop_image_id");
  CREATE INDEX "_applications_v_version_response_cases_order_idx" ON "_applications_v_version_response_cases" USING btree ("_order");
  CREATE INDEX "_applications_v_version_response_cases_parent_id_idx" ON "_applications_v_version_response_cases" USING btree ("_parent_id");
  CREATE INDEX "_applications_v_version_response_cases_icon_idx" ON "_applications_v_version_response_cases" USING btree ("icon_id");
  CREATE INDEX "_applications_v_version_response_cases_desktop_icon_idx" ON "_applications_v_version_response_cases" USING btree ("desktop_icon_id");
  CREATE INDEX "_applications_v_version_version_hero_image_idx" ON "_applications_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_applications_v_version_version_hero_desktop_image_idx" ON "_applications_v" USING btree ("version_hero_desktop_image_id");
  CREATE INDEX "_applications_v_version_version_response_image_idx" ON "_applications_v" USING btree ("version_response_image_id");
  CREATE INDEX "_applications_v_version_version_response_desktop_image_idx" ON "_applications_v" USING btree ("version_response_desktop_image_id");
  CREATE INDEX "_applications_v_version_version_contact_mark_idx" ON "_applications_v" USING btree ("version_contact_mark_id");
  CREATE INDEX "_applications_v_version_version_contact_desktop_mark_idx" ON "_applications_v" USING btree ("version_contact_desktop_mark_id");
  CREATE INDEX "_applications_v_version_version__status_idx" ON "_applications_v" USING btree ("version__status");
  CREATE INDEX "_applications_v_created_at_idx" ON "_applications_v" USING btree ("created_at");
  CREATE INDEX "_applications_v_updated_at_idx" ON "_applications_v" USING btree ("updated_at");
  CREATE INDEX "_applications_v_latest_idx" ON "_applications_v" USING btree ("latest");
  CREATE INDEX "about_members_order_idx" ON "about_members" USING btree ("_order");
  CREATE INDEX "about_members_parent_id_idx" ON "about_members" USING btree ("_parent_id");
  CREATE INDEX "about_members_card_image_idx" ON "about_members" USING btree ("card_image_id");
  CREATE INDEX "about_members_portrait_idx" ON "about_members" USING btree ("portrait_id");
  CREATE INDEX "about_investors_order_idx" ON "about_investors" USING btree ("_order");
  CREATE INDEX "about_investors_parent_id_idx" ON "about_investors" USING btree ("_parent_id");
  CREATE INDEX "about_investors_image_idx" ON "about_investors" USING btree ("image_id");
  CREATE INDEX "about_investors_desktop_image_idx" ON "about_investors" USING btree ("desktop_image_id");
  CREATE INDEX "about_partners_order_idx" ON "about_partners" USING btree ("_order");
  CREATE INDEX "about_partners_parent_id_idx" ON "about_partners" USING btree ("_parent_id");
  CREATE INDEX "about_partners_image_idx" ON "about_partners" USING btree ("image_id");
  CREATE INDEX "about_partners_desktop_image_idx" ON "about_partners" USING btree ("desktop_image_id");
  CREATE INDEX "about_hero_image_idx" ON "about" USING btree ("hero_image_id");
  CREATE INDEX "about_hero_desktop_image_idx" ON "about" USING btree ("hero_desktop_image_id");
  CREATE INDEX "about__status_idx" ON "about" USING btree ("_status");
  CREATE INDEX "_about_v_version_members_order_idx" ON "_about_v_version_members" USING btree ("_order");
  CREATE INDEX "_about_v_version_members_parent_id_idx" ON "_about_v_version_members" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_members_card_image_idx" ON "_about_v_version_members" USING btree ("card_image_id");
  CREATE INDEX "_about_v_version_members_portrait_idx" ON "_about_v_version_members" USING btree ("portrait_id");
  CREATE INDEX "_about_v_version_investors_order_idx" ON "_about_v_version_investors" USING btree ("_order");
  CREATE INDEX "_about_v_version_investors_parent_id_idx" ON "_about_v_version_investors" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_investors_image_idx" ON "_about_v_version_investors" USING btree ("image_id");
  CREATE INDEX "_about_v_version_investors_desktop_image_idx" ON "_about_v_version_investors" USING btree ("desktop_image_id");
  CREATE INDEX "_about_v_version_partners_order_idx" ON "_about_v_version_partners" USING btree ("_order");
  CREATE INDEX "_about_v_version_partners_parent_id_idx" ON "_about_v_version_partners" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_partners_image_idx" ON "_about_v_version_partners" USING btree ("image_id");
  CREATE INDEX "_about_v_version_partners_desktop_image_idx" ON "_about_v_version_partners" USING btree ("desktop_image_id");
  CREATE INDEX "_about_v_version_version_hero_image_idx" ON "_about_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_about_v_version_version_hero_desktop_image_idx" ON "_about_v" USING btree ("version_hero_desktop_image_id");
  CREATE INDEX "_about_v_version_version__status_idx" ON "_about_v" USING btree ("version__status");
  CREATE INDEX "_about_v_created_at_idx" ON "_about_v" USING btree ("created_at");
  CREATE INDEX "_about_v_updated_at_idx" ON "_about_v" USING btree ("updated_at");
  CREATE INDEX "_about_v_latest_idx" ON "_about_v" USING btree ("latest");
  CREATE INDEX "contact_image_idx" ON "contact" USING btree ("image_id");
  CREATE INDEX "contact_desktop_image_idx" ON "contact" USING btree ("desktop_image_id");
  CREATE INDEX "contact__status_idx" ON "contact" USING btree ("_status");
  CREATE INDEX "_contact_v_version_version_image_idx" ON "_contact_v" USING btree ("version_image_id");
  CREATE INDEX "_contact_v_version_version_desktop_image_idx" ON "_contact_v" USING btree ("version_desktop_image_id");
  CREATE INDEX "_contact_v_version_version__status_idx" ON "_contact_v" USING btree ("version__status");
  CREATE INDEX "_contact_v_created_at_idx" ON "_contact_v" USING btree ("created_at");
  CREATE INDEX "_contact_v_updated_at_idx" ON "_contact_v" USING btree ("updated_at");
  CREATE INDEX "_contact_v_latest_idx" ON "_contact_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_nav" CASCADE;
  DROP TABLE "site_overview_links" CASCADE;
  DROP TABLE "site_company_links" CASCADE;
  DROP TABLE "site_social_links" CASCADE;
  DROP TABLE "site_demo_benefits" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "_site_v_version_nav" CASCADE;
  DROP TABLE "_site_v_version_overview_links" CASCADE;
  DROP TABLE "_site_v_version_company_links" CASCADE;
  DROP TABLE "_site_v_version_social_links" CASCADE;
  DROP TABLE "_site_v_version_demo_benefits" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  DROP TABLE "home_about_slides" CASCADE;
  DROP TABLE "home_product_slides" CASCADE;
  DROP TABLE "home_customer_slides" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "_home_v_version_about_slides" CASCADE;
  DROP TABLE "_home_v_version_product_slides" CASCADE;
  DROP TABLE "_home_v_version_customer_slides" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "products_software_slides" CASCADE;
  DROP TABLE "products_hardware_slides" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "_products_v_version_software_slides" CASCADE;
  DROP TABLE "_products_v_version_hardware_slides" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "applications_ideal_slides" CASCADE;
  DROP TABLE "applications_response_cases" CASCADE;
  DROP TABLE "applications" CASCADE;
  DROP TABLE "_applications_v_version_ideal_slides" CASCADE;
  DROP TABLE "_applications_v_version_response_cases" CASCADE;
  DROP TABLE "_applications_v" CASCADE;
  DROP TABLE "about_members" CASCADE;
  DROP TABLE "about_investors" CASCADE;
  DROP TABLE "about_partners" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "_about_v_version_members" CASCADE;
  DROP TABLE "_about_v_version_investors" CASCADE;
  DROP TABLE "_about_v_version_partners" CASCADE;
  DROP TABLE "_about_v" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "_contact_v" CASCADE;
  DROP TYPE "public"."enum_site_status";
  DROP TYPE "public"."enum__site_v_version_status";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum_applications_status";
  DROP TYPE "public"."enum__applications_v_version_status";
  DROP TYPE "public"."enum_about_members_group";
  DROP TYPE "public"."enum_about_status";
  DROP TYPE "public"."enum__about_v_version_members_group";
  DROP TYPE "public"."enum__about_v_version_status";
  DROP TYPE "public"."enum_contact_status";
  DROP TYPE "public"."enum__contact_v_version_status";`)
}
