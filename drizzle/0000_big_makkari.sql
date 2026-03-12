CREATE TABLE `bookmark` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`url` text NOT NULL,
	`folder_id` text NOT NULL,
	`description` text,
	`icon` text,
	`position` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`folder_id`) REFERENCES `bookmark_folder`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `bookmark_folder_idx` ON `bookmark` (`folder_id`);--> statement-breakpoint
CREATE INDEX `bookmark_position_idx` ON `bookmark` (`folder_id`,`position`);--> statement-breakpoint
CREATE TABLE `bookmark_folder` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`parent_id` text,
	`position` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`parent_id`) REFERENCES `bookmark_folder`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `bookmark_folder_parent_idx` ON `bookmark_folder` (`parent_id`);--> statement-breakpoint
CREATE INDEX `bookmark_folder_position_idx` ON `bookmark_folder` (`parent_id`,`position`);