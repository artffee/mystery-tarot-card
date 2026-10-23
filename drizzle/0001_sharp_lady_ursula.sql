CREATE TABLE `page_views` (
	`id` text PRIMARY KEY NOT NULL,
	`day` text NOT NULL,
	`visitor_key` text NOT NULL,
	`path` text NOT NULL,
	`referrer` text NOT NULL,
	`country` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `page_views_day_visitor` ON `page_views` (`day`,`visitor_key`);--> statement-breakpoint
CREATE INDEX `page_views_created` ON `page_views` (`created_at`);--> statement-breakpoint
CREATE INDEX `page_views_visitor_time` ON `page_views` (`visitor_key`,`created_at`);