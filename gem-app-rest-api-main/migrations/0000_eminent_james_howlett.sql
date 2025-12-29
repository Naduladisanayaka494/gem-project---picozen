CREATE TABLE `gem_advert` (
	`id` text PRIMARY KEY NOT NULL,
	`storeId` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`price` integer NOT NULL,
	`isFeatured` text DEFAULT false NOT NULL,
	`status` text DEFAULT 'PENDING' NOT NULL,
	`rejectReason` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `gem_advert_id_unique` ON `gem_advert` (`id`);--> statement-breakpoint
CREATE TABLE `jewellery_advert` (
	`id` text PRIMARY KEY NOT NULL,
	`storeId` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`price` integer NOT NULL,
	`isFeatured` text DEFAULT false NOT NULL,
	`status` text DEFAULT 'PENDING' NOT NULL,
	`rejectReason` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `jewellery_advert_id_unique` ON `jewellery_advert` (`id`);--> statement-breakpoint
CREATE TABLE `file` (
	`id` text PRIMARY KEY NOT NULL,
	`mimeType` text NOT NULL,
	`fileName` text,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `file_id_unique` ON `file` (`id`);--> statement-breakpoint
CREATE TABLE `gem_advert_file` (
	`fileId` text NOT NULL,
	`gemAdvertId` text NOT NULL,
	`purpose` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	PRIMARY KEY(`fileId`, `gemAdvertId`, `purpose`),
	FOREIGN KEY (`fileId`) REFERENCES `file`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`gemAdvertId`) REFERENCES `gem_advert`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `jewellery_advert_file` (
	`fileId` text NOT NULL,
	`jewelleryAdvertId` text NOT NULL,
	`purpose` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	PRIMARY KEY(`fileId`, `jewelleryAdvertId`, `purpose`),
	FOREIGN KEY (`fileId`) REFERENCES `file`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`jewelleryAdvertId`) REFERENCES `jewellery_advert`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `store_file` (
	`fileId` text NOT NULL,
	`storeId` text NOT NULL,
	`purpose` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	PRIMARY KEY(`fileId`, `storeId`, `purpose`),
	FOREIGN KEY (`fileId`) REFERENCES `file`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `gem_offer` (
	`gemAdvertId` text NOT NULL,
	`storeId` text NOT NULL,
	`ownerId` text NOT NULL,
	`initialOffer` real NOT NULL,
	`counterAmount` real,
	`status` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`gemAdvertId`) REFERENCES `gem_advert`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`ownerId`) REFERENCES `user`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `jewellery_offer` (
	`jewelleryAdvertId` text NOT NULL,
	`storeId` text NOT NULL,
	`ownerId` text NOT NULL,
	`initialOffer` real NOT NULL,
	`counterAmount` real,
	`status` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`jewelleryAdvertId`) REFERENCES `jewellery_advert`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`ownerId`) REFERENCES `user`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `store_follower` (
	`storeId` text NOT NULL,
	`userId` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `store_review` (
	`id` text PRIMARY KEY NOT NULL,
	`userId` text NOT NULL,
	`storeId` text NOT NULL,
	`rating` integer NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE cascade ON DELETE cascade,
	FOREIGN KEY (`storeId`) REFERENCES `store`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `store_review_id_unique` ON `store_review` (`id`);--> statement-breakpoint
CREATE TABLE `store` (
	`id` text PRIMARY KEY NOT NULL,
	`ownerId` text NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`phone` text NOT NULL,
	`country` text NOT NULL,
	`publicContactInfoEnabled` text DEFAULT true NOT NULL,
	`postAdvertisementsEnabled` text DEFAULT true NOT NULL,
	`offersEnabled` text DEFAULT true NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL,
	FOREIGN KEY (`ownerId`) REFERENCES `user`(`id`) ON UPDATE cascade ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `store_id_unique` ON `store` (`id`);--> statement-breakpoint
CREATE UNIQUE INDEX `store_ownerId_unique` ON `store` (`ownerId`);--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`role` text NOT NULL,
	`createdAt` integer NOT NULL,
	`updatedAt` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_id_unique` ON `user` (`id`);