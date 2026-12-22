-- DropIndex
DROP INDEX `customers_email_key` ON `customers`;

-- AlterTable
ALTER TABLE `customers` DROP COLUMN `password`;
