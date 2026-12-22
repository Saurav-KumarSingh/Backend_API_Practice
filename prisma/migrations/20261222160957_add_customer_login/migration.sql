-- AlterTable
ALTER TABLE `customers` ADD COLUMN `password` VARCHAR(255) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `customers_email_key` ON `customers`(`email`);
