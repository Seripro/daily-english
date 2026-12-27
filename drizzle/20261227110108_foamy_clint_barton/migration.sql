CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`date` text NOT NULL UNIQUE,
	`title` text NOT NULL,
	`content` text NOT NULL,
	`source_url` text NOT NULL UNIQUE
);
