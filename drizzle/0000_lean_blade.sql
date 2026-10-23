CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`product` text NOT NULL,
	`details` text NOT NULL,
	`message` text NOT NULL,
	`consent` integer NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`source_key` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `enquiries_source_time` ON `enquiries` (`source_key`,`created_at`);--> statement-breakpoint
CREATE INDEX `enquiries_created` ON `enquiries` (`created_at`);